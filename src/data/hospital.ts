export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  ctaLabel: string;
  careFocus: string[];
  facilityImage?: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  author: string;
  source: string;
  quote: string;
}

export interface FacilityPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'campus' | 'diagnostics' | 'critical-care' | 'reception';
}

export interface CinematicSequenceMeta {
  id: 'campus-arrival' | 'facade-approach' | 'interior-lobby' | 'atrium-walk';
  title: string;
  location: string;
  delivery: 'video' | 'sequence';
  note: string;
}

export const HOSPITAL_INFO = {
  name: 'Keerthi Hospitals',
  tagline: 'Compassionate Care, Trusted Expertise',
  motto: 'Care · Compassion · Trust',
  heroDescription:
    '24x7 Emergency Services & Affordable Multispeciality Care in Sangareddy.',
  rating: '4.2/5',
  ratingSummary: 'Trusted by 40+ happy patients on Google.',
  phoneDisplay: '084650 00939',
  phoneHref: 'tel:08465000939',
  timingsShort: 'Open 24 Hours',
  timingsFull: 'Open 24 Hours / 7 Days a week',
  addressShort: 'J4G9+84H, H.no. 7-52/7, Fasalwadi, Sangareddy.',
  addressFull:
    'J4G9+84H, H.no. 7-52/7, Fasalwadi Village, Near Fasalwadi X Roads, Sangareddy Mandal, Telangana 502294',
  instagramUrl: 'https://www.instagram.com/keerthihospitals_/',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.373264421115!2d77.96492761488052!3d17.626948299000185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbf7253bad415f%3A0xd4ac0fa63e582a26!2sKeerthi%20Hospitals!5e0!3m2!1sen!2sin!4v1717315200000!5m2!1sen!2sin',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=17.626948,77.964928',
  logoSrc: '/images/brand/keerthi-logo.png',
} as const;

export const ABOUT_CONTENT = {
  lead: 'A multispeciality healthcare facility in Fasalwadi, Sangareddy built on treating every patient like family.',
  paragraphs: [
    'Keerthi Hospitals is a premier multispeciality healthcare facility located in the peaceful surroundings of Fasalwadi, Sangareddy. Founded with a vision to provide accessible and high-quality medical care to the community, we have established ourselves as a trusted name in the region.',
    'Our hospital is built on the philosophy of treating patients like family. We believe that healing requires not just medical expertise, but also a compassionate environment. Our lead doctors and care team are dedicated to ensuring every patient receives personalized attention.',
  ],
  pillars: [
    'Highly experienced and caring team',
    'Affordable surgery costs',
    'Clean and sophisticated infrastructure',
  ],
  mission:
    'To deliver world-class healthcare services with a human touch, ensuring affordability and accessibility for everyone in Sangareddy and beyond through our clean, professional, and patient-centric approach.',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-medicine',
    title: 'General Medicine',
    summary:
      'Comprehensive diagnosis and treatment for common illnesses and chronic conditions. Our physicians are attentive listeners who provide holistic, ongoing care.',
    ctaLabel: 'Book Consultation',
    careFocus: [
      'Evaluation of acute fevers and seasonal illnesses',
      'Management of chronic medical conditions',
      'Preventive check-ups and physician follow-up',
    ],
    facilityImage: '/images/facility/reception-waiting.webp',
  },
  {
    id: 'emergency-trauma',
    title: 'Emergency & Trauma',
    summary:
      '24/7 emergency services equipped to handle critical situations. Our clinical team is always ready to respond with immediate medical attention.',
    ctaLabel: 'Call Emergency Desk',
    careFocus: [
      'Round-the-clock emergency intake and triage',
      'Dedicated ICU and Emergency Ward monitoring',
      'Immediate stabilization and rapid diagnostic access',
    ],
    facilityImage: '/images/facility/icu-ward.webp',
  },
  {
    id: 'general-surgery',
    title: 'General Surgery',
    summary:
      'Affordable and safe surgical procedures performed by experienced surgeons, maintaining strict hygiene and attentive post-operative care.',
    ctaLabel: 'Request Surgical Consultation',
    careFocus: [
      'Pre-operative assessment and counselling',
      'Strict hygiene and sterile surgical protocols',
      'Structured inpatient recovery and follow-up',
    ],
    facilityImage: '/images/facility/hospital-entrance.webp',
  },
  {
    id: 'maternity-child-care',
    title: 'Maternity & Child Care',
    summary:
      'Gynecology and pediatric specialists caring for mother and child with family-like support throughout pregnancy, delivery, and early childhood.',
    ctaLabel: 'Request Maternity Appointment',
    careFocus: [
      'Antenatal consultations and maternal guidance',
      'Gynecological care in a private, supportive setting',
      'Pediatric check-ups and child health support',
    ],
    facilityImage: '/images/facility/reception-waiting.webp',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    summary:
      'Reliable diagnostic imaging and laboratory services to support accurate treatment, combining fast turnaround with modern equipment.',
    ctaLabel: 'Enquire About Diagnostics',
    careFocus: [
      'In-house CT Scan facility',
      'Digital X-Ray imaging services',
      'Timely diagnostic reports to guide treatment',
    ],
    facilityImage: '/images/facility/ct-scan.webp',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    summary:
      'Treatment for bone and joint issues, helping patients recover mobility from fractures, sprains, and chronic musculoskeletal pain.',
    ctaLabel: 'Consult Orthopedic Specialist',
    careFocus: [
      'Fracture assessment and trauma stabilization',
      'Digital X-Ray evaluation for joint and bone pain',
      'Rehabilitation and mobility follow-up guidance',
    ],
    facilityImage: '/images/facility/x-ray-machine.webp',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sr',
    initials: 'S',
    author: 'S R',
    source: 'Google Review',
    quote:
      'Exceptional experience. The doctor showed genuine concern for my mother’s wellbeing. The hospitality was outstanding, providing a comforting environment throughout our stay. Highly recommends for top-notch medical care.',
  },
  {
    id: 'sri-gowri-reddy',
    initials: 'SG',
    author: 'Sri Gowri Reddy',
    source: 'Google Review',
    quote:
      'Practitioners are courteous and friendly. Very professional, kind, and understanding. The doctor listens to questions and concerns and is very engaged in care.',
  },
  {
    id: 'purnanand-gajjala',
    initials: 'PG',
    author: 'Purnanand Gajjala',
    source: 'Google Review',
    quote:
      'Great and well-maintained hospital. Very good experience with the best doctors on duty.',
  },
  {
    id: 'mahendar-reddy',
    initials: 'MR',
    author: 'Mahendar Reddy',
    source: 'Google Review',
    quote:
      'Nice hospital location, peaceful atmosphere. Patient care is good and vehicle parking is excellent.',
  },
  {
    id: 'ajmeera-rajesh',
    initials: 'AR',
    author: 'Ajmeera Rajesh',
    source: 'Google Review',
    quote:
      'Never seen a hospital like this in Sangareddy. Surgeries at affordable prices. Doctors and staff interact with patients like family or friends.',
  },
];

export const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: 'hospital-building',
    src: '/images/facility/hospital-building.webp',
    alt: 'Keerthi Hospitals exterior building in Fasalwadi, Sangareddy',
    caption: 'Keerthi Hospitals - Modern Infrastructure',
    category: 'campus',
  },
  {
    id: 'reception-waiting',
    src: '/images/facility/reception-waiting.webp',
    alt: 'Spacious reception counter and patient waiting area inside Keerthi Hospitals',
    caption: 'Spacious Reception & Waiting Area',
    category: 'reception',
  },
  {
    id: 'hospital-entrance',
    src: '/images/facility/hospital-entrance.webp',
    alt: 'Frameless glass main entrance doors and clean corridor at Keerthi Hospitals',
    caption: 'Main Entrance & Corridor',
    category: 'reception',
  },
  {
    id: 'ct-scan',
    src: '/images/facility/ct-scan.webp',
    alt: 'CT scan imaging suite at Keerthi Hospitals',
    caption: 'Advanced CT Scan Facility',
    category: 'diagnostics',
  },
  {
    id: 'x-ray-machine',
    src: '/images/facility/x-ray-machine.webp',
    alt: 'Digital X-ray diagnostic room at Keerthi Hospitals',
    caption: 'Digital X-Ray Services',
    category: 'diagnostics',
  },
  {
    id: 'icu-ward',
    src: '/images/facility/icu-ward.webp',
    alt: 'Intensive Care Unit and emergency patient beds at Keerthi Hospitals',
    caption: 'ICU & Emergency Ward',
    category: 'critical-care',
  },
];

export const FAQS = [
  {
    question: 'Is Keerthi Hospitals open 24 hours for emergencies?',
    answer:
      'Yes. Keerthi Hospitals is open 24 hours a day, 7 days a week, including Emergency & Trauma support. For immediate assistance, call 084650 00939.',
  },
  {
    question: 'Where is Keerthi Hospitals located in Sangareddy?',
    answer:
      'The hospital is located at J4G9+84H, H.no. 7-52/7, Fasalwadi Village, Near Fasalwadi X Roads, Sangareddy Mandal, Telangana 502294.',
  },
  {
    question: 'Is submitting the online appointment form an instant confirmed slot?',
    answer:
      'No. An online submission creates an appointment request for our front-desk team to call you back and confirm doctor availability and timing.',
  },
  {
    question: 'Should I upload reports or type medical symptoms in the website form?',
    answer:
      'No. For your privacy, please do not enter medical records, diagnoses, or sensitive clinical history into website enquiry forms. Discuss clinical details directly with our doctors during your call or visit.',
  },
  {
    question: 'What diagnostic facilities are available on-site?',
    answer:
      'Verified facility documentation confirms an in-house CT Scan suite, Digital X-Ray imaging room, and diagnostic lab support for timely reporting.',
  },
  {
    question: 'Is parking available at the hospital?',
    answer:
      'Yes, patient reviews highlight convenient vehicle parking and a peaceful setting at the Fasalwadi campus.',
  },
] as const;

export const UNVERIFIED_RECORDS_NOTE = [
  {
    area: 'Named Doctor Profiles',
    status: 'Pending Official Medical Roster',
    detail:
      'The existing hospital site mentions General Medicine physicians, surgeons, gynecologists, and pediatricians without publishing individual doctor names, registration IDs, or OPD timings.',
  },
  {
    area: 'Official Hospital Email',
    status: 'Not Published on Existing Site',
    detail:
      'No dedicated Keerthi Hospitals email address was published on the existing site. Telephone enquiries use 084650 00939.',
  },
  {
    area: 'Live Online Slot Inventory',
    status: 'Desk Callback Confirmation',
    detail:
      'There is no connected hospital EHR/slot database; all web appointment submissions are structured enquiry requests confirmed by telephone.',
  },
] as const;
