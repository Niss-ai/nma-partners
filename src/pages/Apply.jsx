import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const DOCUSEAL_URL = "https://docuseal.com/d/jkgEWVLA1yDSCN";
const LEAD_ENDPOINT = "https://formsubmit.co/ajax/kevin@nma-partners.com";

const inputClass = "w-full border border-gray-300 bg-white px-4 py-3 text-sm text-[#1C1C1C] focus:outline-none focus:border-[#A0654A]";

export default function Apply() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', email: '' });
  const [sms, setSms] = useState(false);
  const [smsMarketing, setSmsMarketing] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'New NMA Partners application inquiry',
          _template: 'table',
          name: form.name,
          business: form.business,
          phone: form.phone,
          email: form.email,
          sms_consent: sms ? 'YES - opted in to SMS' : 'NO',
          sms_consent_timestamp: sms ? new Date().toISOString() : '',
          sms_consent_page: window.location.href,
          sms_marketing_consent: smsMarketing ? 'YES - opted in to marketing SMS' : 'NO',
          sms_marketing_consent_timestamp: smsMarketing ? new Date().toISOString() : '',
        }),
      });
    } catch (err) {
      // continue to the application even if the notification fails
    }
    window.location.href = DOCUSEAL_URL;
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <div className="h-1 w-full bg-gradient-to-r from-[#A0654A] via-[#c4896a] to-[#A0654A]" />
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <Link to="/Home" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#A0654A] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <img src="/logo.png" alt="NMA Partners" className="h-14 w-auto mb-6" />
        <h1 className="text-4xl font-black text-[#1C1C1C]">Start Your Application</h1>
        <p className="mt-3 text-gray-500 text-sm leading-relaxed">
          Tell us how to reach you. After you submit, you'll continue to the secure application and your NMA advisor will work your file from start to finish.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input className={inputClass} placeholder="Full name" required value={form.name} onChange={update('name')} autoComplete="name" />
          <input className={inputClass} placeholder="Business name" required value={form.business} onChange={update('business')} autoComplete="organization" />
          <input className={inputClass} placeholder="Mobile phone" type="tel" required value={form.phone} onChange={update('phone')} autoComplete="tel" />
          <input className={inputClass} placeholder="Email" type="email" required value={form.email} onChange={update('email')} autoComplete="email" />

          <label className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
            <input
              type="checkbox"
              checked={sms}
              onChange={(e) => setSms(e.target.checked)}
              className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#A0654A]"
            />
            <span>
              I agree to receive SMS messages from NMA Partners about my application and account, including status updates and document requests. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of receiving funding. We will not share your mobile information with third parties or affiliates for marketing or promotional purposes.{' '}
              <a href="/PrivacyPolicy" className="text-[#A0654A] underline">Privacy Policy</a> | <a href="/TermsAndConditions" className="text-[#A0654A] underline">Terms &amp; Conditions</a>
            </span>
          </label>

          <label className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
            <input
              type="checkbox"
              checked={smsMarketing}
              onChange={(e) => setSmsMarketing(e.target.checked)}
              className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#A0654A]"
            />
            <span>
              I agree to receive recurring marketing text messages from NMA Partners about business funding offers, new programs and promotions at the mobile number provided. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of any purchase or of receiving funding. We will not share your mobile information with third parties or affiliates for marketing or promotional purposes.{' '}
              <a href="/PrivacyPolicy" className="text-[#A0654A] underline">Privacy Policy</a> | <a href="/TermsAndConditions" className="text-[#A0654A] underline">Terms &amp; Conditions</a>
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#A0654A] hover:bg-[#8a5240] disabled:opacity-60 text-white font-bold px-8 py-4 text-sm transition-colors"
          >
            {submitting ? 'Submitting...' : 'Continue to Application'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-12 border-t border-gray-200 pt-6 flex gap-6 text-xs text-gray-400">
          <Link to="/PrivacyPolicy" className="hover:text-[#A0654A]">Privacy Policy</Link>
          <Link to="/TermsAndConditions" className="hover:text-[#A0654A]">Terms &amp; Conditions</Link>
        </div>
      </div>
    </div>
  );
}
