import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const defaultChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chromePath =
  process.env.PLAYWRIGHT_CHROME_PATH ||
  (fs.existsSync(defaultChrome) ? defaultChrome : undefined);
const shotsDir =
  process.env.QA_SHOTS_DIR || path.join(process.cwd(), 'test-results', 'qa-shots');
const videoDir =
  process.env.QA_VIDEO_DIR || path.join(process.cwd(), 'test-results', 'qa-video');
fs.mkdirSync(shotsDir, { recursive: true });
fs.mkdirSync(videoDir, { recursive: true });

const port = 3177;
const baseUrl = `http://127.0.0.1:${port}`;

const nextServer = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-p', String(port), '-H', '127.0.0.1'],
  {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
  }
);

let serverLog = '';
nextServer.stdout.on('data', (d) => { serverLog += d.toString(); });
nextServer.stderr.on('data', (d) => { serverLog += d.toString(); });

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(baseUrl);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Next.js server failed to start:\n${serverLog}`);
}

const ROUTES = [
  '/',
  '/about',
  '/services',
  '/doctors',
  '/facilities',
  '/patient-info',
  '/appointments',
  '/contact',
  '/testimonials',
  '/gallery',
  '/privacy',
];

const VIEWPORTS = [
  { name: '360', width: 360, height: 800 },
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '1024', width: 1024, height: 768 },
  { name: '1440', width: 1440, height: 900 },
];

const report = {
  preludeAcceptance: null,
  openingAcceptance: null,
  hudStrippedAcceptance: null,
  holdBeatChecks: [],
  endOfScrollPersistence: null,
  routeChecks: [],
  viewportOverflowChecks: [],
  interactions: {},
  walkthroughVideo: null,
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
};

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({
    ...(chromePath ? { executablePath: chromePath } : {}),
    headless: true,
    args: [
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-gl=angle',
      '--use-angle=swiftshader',
    ],
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      report.consoleErrors.push({ url: page.url(), text: msg.text() });
    }
  });
  page.on('pageerror', (err) => {
    report.pageErrors.push({ url: page.url(), text: err.message });
  });
  page.on('response', (res) => {
    if (res.url().startsWith(baseUrl) && res.status() >= 400) {
      report.failedRequests.push({ url: res.url(), status: res.status() });
    }
  });

  // 1. Opening Threshold Prelude (loads core tour first) -> Click to Enter Animation -> Aerial Dawn
  await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
  const enterBtn = page.getByRole('button', { name: /Enter Hospital/i });
  await enterBtn.waitFor({ state: 'visible', timeout: 20000 });
  report.preludeAcceptance = {
    preludeVisible: await enterBtn.isVisible(),
    headerCount: await page.locator('header').count(),
  };
  await page.screenshot({ path: path.join(shotsDir, '00-prelude-1440.png') });

  await enterBtn.click();
  await page.waitForTimeout(2300);

  report.openingAcceptance = await page.evaluate(() => {
    const headerCount = document.querySelectorAll('header').length;
    const vid = document.querySelector('video');
    const vidRect = vid?.getBoundingClientRect();
    const menuBtn = document.querySelector('button[aria-label="Open hospital navigation and chapters"]');
    const menuOpacity = menuBtn?.parentElement ? getComputedStyle(menuBtn.parentElement).opacity : null;
    const visibleOverlays = [...document.querySelectorAll('section')].filter(
      (s) => getComputedStyle(s).opacity !== '0'
    ).length;
    const preludeLeft = document.querySelector('div[aria-label="Welcome to Keerthi Hospitals"]');
    const scrollPromptBtn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.trim() === 'Scroll'
    );
    const scrollCueVisible =
      scrollPromptBtn?.parentElement
        ? getComputedStyle(scrollPromptBtn.parentElement).opacity === '1'
        : false;
    return {
      headerCount,
      preludeUnmounted: !preludeLeft,
      scrollCueVisibleAtStart: scrollCueVisible,
      videoFullViewport:
        vidRect &&
        Math.round(vidRect.width) === window.innerWidth &&
        Math.round(vidRect.height) === window.innerHeight,
      videoHasLoopAttr: vid?.hasAttribute('loop') ?? true,
      videoReadyState: vid?.readyState,
      menuHiddenAtLoad: menuOpacity === '0',
      visibleOverlaysAtLoad: visibleOverlays,
    };
  });
  await page.screenshot({ path: path.join(shotsDir, '00-opening-1440.png') });

  // 2. Test all 7 Solid Architectural Freezes + Smooth Transitions
  const maxScroll = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );

  const beats = [
    { file: '01-hold-arrival', pct: 0.126, expectedHeading: 'Keerthi Hospitals' },
    { file: '02-hold-location', pct: 0.257, expectedHeading: 'Fasalwadi, Sangareddy' },
    { file: '03-hold-philosophy', pct: 0.43, expectedHeading: 'Treating every patient' },
    { file: '04-hold-specialties', pct: 0.551, expectedHeading: 'Six specialties' },
    { file: '05-hold-emergency', pct: 0.668, expectedHeading: '24×7 Emergency' },
    { file: '06-bridge-doors', pct: 0.744, expectedHeading: null },
    { file: '07-hold-facilities', pct: 0.861, expectedHeading: 'Spotless' },
    { file: '08-bridge-corridor', pct: 0.916, expectedHeading: null },
    { file: '09-hold-atrium-end', pct: 1.0, expectedHeading: 'Ready whenever your' },
  ];

  for (const b of beats) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(maxScroll * b.pct));
    await page.waitForTimeout(1050);

    const state = await page.evaluate((expected) => {
      const canvas = document.querySelector('canvas');
      const rect = canvas?.getBoundingClientRect();
      const activeSections = [...document.querySelectorAll('section')].filter(
        (s) => s.getAttribute('aria-hidden') === 'false'
      );
      const activeHeadings = activeSections.map((s) =>
        s.querySelector('h1, h2')?.textContent?.trim()
      );
      const activeButtonsCount = activeSections.reduce(
        (acc, s) => acc + s.querySelectorAll('a, button').length,
        0
      );
      let centeredOk = true;
      if (activeSections[0]) {
        const sr = activeSections[0].getBoundingClientRect();
        centeredOk = sr.top === 0 && Math.round(sr.height) === window.innerHeight;
      }
      return {
        canvasFullViewport:
          rect &&
          Math.round(rect.top) === 0 &&
          Math.round(rect.width) === window.innerWidth &&
          Math.round(rect.height) === window.innerHeight,
        activeSectionCount: activeSections.length,
        activeHeadings,
        activeButtonsCount,
        centeredOk,
        matchesExpected: expected ? activeHeadings.some((h) => h?.includes(expected)) : true,
      };
    }, b.expectedHeading);

    report.holdBeatChecks.push({ beat: b.file, pct: b.pct, ...state });
    await page.screenshot({ path: path.join(shotsDir, `${b.file}.png`) });
  }

  report.hudStrippedAcceptance = await page.evaluate(() => ({
    leftRailCount: document.querySelectorAll('aside').length,
    sangareddyHudCount: [...document.querySelectorAll('span')].filter((el) =>
      el.textContent?.includes('SANGAREDDY')
    ).length,
    bottomProgressCount: [...document.querySelectorAll('div')].filter((el) => {
      const cs = getComputedStyle(el);
      return cs.height === '3px' && cs.position === 'absolute';
    }).length,
  }));

  report.endOfScrollPersistence = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const r = canvas?.getBoundingClientRect();
    return {
      scrollY: window.scrollY,
      maxScroll: document.documentElement.scrollHeight - window.innerHeight,
      canvasStillPinnedTopZero: r ? Math.round(r.top) === 0 : false,
      canvasHeight: r ? Math.round(r.height) : 0,
    };
  });

  // 3. Test Menu Overlay + Inner Routes
  await page.getByRole('button', { name: 'Open hospital navigation and chapters' }).click();
  await page.waitForTimeout(300);
  report.interactions.menuVisible = await page.getByRole('dialog').isVisible();
  await page.keyboard.press('Escape');

  // Check deployment endpoints & immutable cache headers
  const smRes = await fetch(`${baseUrl}/sitemap.xml`);
  const rbRes = await fetch(`${baseUrl}/robots.txt`);
  const mediaRes = await fetch(`${baseUrl}/media/film/01-aerial-horizon/frame-001.webp`);
  report.deployChecks = {
    sitemapStatus: smRes.status,
    robotsStatus: rbRes.status,
    mediaCacheControl: mediaRes.headers.get('cache-control'),
    securityNoSniff: smRes.headers.get('x-content-type-options'),
  };

  for (const route of ROUTES) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
    await page.waitForTimeout(350);
    const check = await page.evaluate(() => {
      const brokenImgs = [...document.querySelectorAll('img')]
        .filter((img) => getComputedStyle(img).display !== 'none' && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.getAttribute('src'));
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      return { brokenImgs, overflowX };
    });
    report.routeChecks.push({ route, ...check });
  }

  // 4. Responsive overflow checks across 360, 390, 768, 1024, 1440
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const route of ['/', '/services', '/facilities', '/appointments', '/contact']) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
      await page.waitForTimeout(300);
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      }));
      report.viewportOverflowChecks.push({ viewport: vp.name, route, ...metrics });
    }
  }

  await context.close();

  // Mobile 390x844 (hasTouch: true, isMobile: true) binary pack preload + zero-crash scroll check
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  const mPage = await mobileCtx.newPage();
  const mobileFilmRequests = [];
  const mobileConsoleErrors = [];
  const mobilePageErrors = [];
  mPage.on('console', (msg) => {
    if (msg.type() === 'error') mobileConsoleErrors.push(msg.text());
  });
  mPage.on('pageerror', (err) => mobilePageErrors.push(err.message));
  mPage.on('request', (req) => {
    const u = req.url();
    if (u.includes('/media/film')) mobileFilmRequests.push(u);
  });

  await mPage.goto(`${baseUrl}/`, { waitUntil: 'load' });
  const mEnterBtn = mPage.getByRole('button', { name: /Enter Hospital/i });
  await mEnterBtn.waitFor({ state: 'visible', timeout: 20000 });
  await mEnterBtn.click();
  await mPage.waitForTimeout(2200);
  await mPage.screenshot({ path: path.join(shotsDir, 'mobile-390-opening-scroll.png') });

  const mMax = await mPage.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );
  await mPage.evaluate((y) => window.scrollTo(0, y), Math.round(mMax * 0.551));
  await mPage.waitForTimeout(750);
  await mPage.screenshot({ path: path.join(shotsDir, 'mobile-390-specialties.png') });
  await mPage.evaluate((y) => window.scrollTo(0, y), mMax);
  await mPage.waitForTimeout(750);
  await mPage.screenshot({ path: path.join(shotsDir, 'mobile-390-final-hold.png') });

  report.mobilePackAcceptance = {
    totalMediaRequests: mobileFilmRequests.length,
    allPackRequestsBin: mobileFilmRequests.every((u) => u.includes('/media/film-mobile/') && u.endsWith('.bin')),
    mobileConsoleErrors,
    mobilePageErrors,
  };
  await mobileCtx.close();

  // 5. Continuous mousewheel walkthrough video capturing Click-to-Enter + buttery Lenis scroll across all Freezes
  const vidContext = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: videoDir, size: { width: 1280, height: 720 } },
  });
  const vidPage = await vidContext.newPage();
  await vidPage.goto(`${baseUrl}/`, { waitUntil: 'load' });
  const vidEnterBtn = vidPage.getByRole('button', { name: /Enter Hospital/i });
  await vidEnterBtn.waitFor({ state: 'visible', timeout: 20000 });
  await vidEnterBtn.click();
  await vidPage.waitForTimeout(2200);

  for (let step = 0; step < 52; step++) {
    await vidPage.mouse.wheel(0, 340);
    await vidPage.waitForTimeout(130);
    if (step === 6 || step === 13 || step === 22 || step === 29 || step === 36 || step === 45) {
      await vidPage.waitForTimeout(550);
    }
  }
  await vidPage.waitForTimeout(900);
  const vPath = await vidPage.video().path();
  await vidContext.close();
  const finalVid = path.join(videoDir, 'keerthi-walkthrough.webm');
  if (fs.existsSync(finalVid)) fs.unlinkSync(finalVid);
  fs.renameSync(vPath, finalVid);
  report.walkthroughVideo = finalVid;

  console.log(JSON.stringify(report, null, 2));
} finally {
  if (browser) await browser.close();
  if (nextServer.pid) {
    spawn('taskkill', ['/pid', String(nextServer.pid), '/f', '/t']);
  }
}
