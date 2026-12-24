'use client';

import { CheckCircle2, Info, Phone, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { HOSPITAL_INFO, SERVICES } from '@/data/hospital';

interface EnquiryFormProps {
  mode: 'appointment' | 'contact';
  initialDepartment?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  name: string;
  phone: string;
  department: string;
  preferredWindow: string;
  submittedAt: string;
}

export function EnquiryForm({ mode, initialDepartment = '' }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(
    initialDepartment || (mode === 'appointment' ? SERVICES[0].title : 'General Enquiry')
  );
  const [preferredWindow, setPreferredWindow] = useState('Morning (8:00 AM – 12:00 PM)');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter the patient or family contact name (at least 2 characters).');
      return;
    }

    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number so the hospital desk can reach you.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          name: trimmedName,
          phone: cleanedPhone,
          department,
          preferredWindow,
          notes: notes.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || 'Could not submit your request.');
      }

      setReceipt(payload);
      setName('');
      setPhone('');
      setNotes('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please call 084650 00939 directly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#b7e1d1] bg-[#f1faf6] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1c7c5c]" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-[#0d1b2a]">
              {mode === 'appointment'
                ? 'Appointment Request Recorded'
                : 'Message Request Recorded'}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#2c443b]">
              Thank you, <strong>{receipt.name}</strong>. This request is queued for desk
              callback confirmation and is not yet a confirmed time slot.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#cde8dd] bg-white p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-[#5a6c82]">Reference ID</dt>
            <dd className="font-mono-spec mt-0.5 font-semibold text-[#0d1b2a]">
              {receipt.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#5a6c82]">Callback Phone</dt>
            <dd className="font-mono-spec mt-0.5 font-semibold text-[#0d1b2a]">
              {receipt.phone}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#5a6c82]">Department / Topic</dt>
            <dd className="mt-0.5 font-medium text-[#0d1b2a]">{receipt.department}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#5a6c82]">Preferred Window</dt>
            <dd className="mt-0.5 font-medium text-[#0d1b2a]">{receipt.preferredWindow}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0a66a6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#085186]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {HOSPITAL_INFO.phoneDisplay} for Immediate Assistance
          </a>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="rounded-lg border border-[#d9e1eb] bg-white px-4 py-2.5 text-sm font-medium text-[#0d1b2a] hover:bg-[#f2f5f9]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-2.5 rounded-xl border border-[#cde0f0] bg-[#f2f7fc] p-4 text-xs leading-relaxed text-[#24405c]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0a66a6]" aria-hidden="true" />
        <p>
          <strong>Request Notice:</strong>{' '}
          {mode === 'appointment'
            ? 'Submitting this form creates an appointment callback request—it is not an instant confirmed booking.'
            : 'Our front desk responds to callback requests during operational hours.'}{' '}
          For urgent medical emergencies, call{' '}
          <a href={HOSPITAL_INFO.phoneHref} className="font-mono-spec font-semibold underline">
            {HOSPITAL_INFO.phoneDisplay}
          </a>{' '}
          (24x7).
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#f2c4c6] bg-[#fdf3f3] p-4 text-sm text-[#8d1d22]"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${mode}`}
            className="block text-sm font-medium text-[#0d1b2a]"
          >
            Full Name <span className="text-[#c8232c]">*</span>
          </label>
          <input
            id={`name-${mode}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Patient or family member name"
            className="mt-1.5 w-full rounded-lg border border-[#cad5e2] bg-white px-3.5 py-2.5 text-sm text-[#0d1b2a] placeholder:text-[#7c8ea3] focus:border-[#0a66a6] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${mode}`}
            className="block text-sm font-medium text-[#0d1b2a]"
          >
            Phone Number <span className="text-[#c8232c]">*</span>
          </label>
          <input
            id={`phone-${mode}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile or landline"
            className="font-mono-spec mt-1.5 w-full rounded-lg border border-[#cad5e2] bg-white px-3.5 py-2.5 text-sm text-[#0d1b2a] placeholder:font-sans placeholder:text-[#7c8ea3] focus:border-[#0a66a6] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`department-${mode}`}
            className="block text-sm font-medium text-[#0d1b2a]"
          >
            {mode === 'appointment' ? 'Department / Specialty' : 'Enquiry Topic'}
          </label>
          <select
            id={`department-${mode}`}
            name="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#cad5e2] bg-white px-3.5 py-2.5 text-sm text-[#0d1b2a] focus:border-[#0a66a6] focus:outline-none"
          >
            {mode === 'contact' && <option value="General Enquiry">General Enquiry</option>}
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Directions / Billing / Other">Directions / Billing / Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`window-${mode}`}
            className="block text-sm font-medium text-[#0d1b2a]"
          >
            Preferred Callback / Visit Window
          </label>
          <select
            id={`window-${mode}`}
            name="preferredWindow"
            value={preferredWindow}
            onChange={(e) => setPreferredWindow(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#cad5e2] bg-white px-3.5 py-2.5 text-sm text-[#0d1b2a] focus:border-[#0a66a6] focus:outline-none"
          >
            <option value="Morning (8:00 AM – 12:00 PM)">Morning (8:00 AM – 12:00 PM)</option>
            <option value="Afternoon (12:00 PM – 4:00 PM)">Afternoon (12:00 PM – 4:00 PM)</option>
            <option value="Evening (4:00 PM – 8:00 PM)">Evening (4:00 PM – 8:00 PM)</option>
            <option value="Anytime">Anytime</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`notes-${mode}`}
          className="block text-sm font-medium text-[#0d1b2a]"
        >
          Scheduling Note (Optional)
        </label>
        <textarea
          id={`notes-${mode}`}
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Preferred date or general question (do not include medical reports, symptoms, or diagnoses)"
          className="mt-1.5 w-full rounded-lg border border-[#cad5e2] bg-white px-3.5 py-2.5 text-sm text-[#0d1b2a] placeholder:text-[#7c8ea3] focus:border-[#0a66a6] focus:outline-none"
        />
        <p className="mt-1.5 text-xs text-[#5a6c82]">
          For your clinical privacy, do not enter symptoms, test results, or medical history
          here.
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-lg bg-[#0a66a6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#085186] disabled:opacity-60 sm:w-auto"
      >
        {submitting
          ? 'Submitting Request…'
          : mode === 'appointment'
          ? 'Submit Appointment Request'
          : 'Send Enquiry Request'}
      </button>
    </form>
  );
}
