import { useState } from 'react';
import { motion } from 'framer-motion';

type Variant = 'residential' | 'commercial' | 'general';

interface Props {
  variant?: Variant;
}

const propertyTypes: Record<Variant, string[]> = {
  residential: ['Apartment', 'Villa', 'Bungalow', 'Plot', 'Not sure yet'],
  commercial: ['Office Space', 'Shop/Showroom', 'Preleased Asset', 'Warehouse', 'Build-to-Suit'],
  general: ['Residential', 'Commercial', 'Land or Plot', 'Industrial', 'Not Sure'],
};

const budgetRanges: Record<Variant, string[]> = {
  residential: ['Under ₹50L', '₹50L – ₹1Cr', '₹1Cr – ₹2Cr', '₹2Cr – ₹5Cr', '₹5Cr+'],
  commercial: ['₹50L – ₹1Cr', '₹1Cr – ₹5Cr', '₹5Cr – ₹25Cr', '₹25Cr+'],
  general: ['Under ₹50L', '₹50L – ₹1Cr', '₹1Cr – ₹3Cr', '₹3Cr – ₹10Cr', '₹10Cr+'],
};

const buttonText: Record<Variant, string> = {
  residential: 'Find My Property',
  commercial: 'Get Investment Options',
  general: 'Find My Property',
};

export default function InquiryForm({ variant = 'general' }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    // TODO: Replace with actual form endpoint (Formspree / Cloudflare Worker)
    await new Promise((r) => setTimeout(r, 1000));

    setSubmitted(true);
    setSubmitting(false);

    // Redirect to thank-you page
    window.location.href = '/thank-you';
  }

  const inputClasses =
    'w-full rounded-sm border border-charcoal-400/75 bg-white px-4 py-3 font-sans text-sm text-charcoal-700 placeholder:text-charcoal-400 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-300 transition-colors';

  const selectClasses =
    'w-full appearance-none rounded-sm border border-charcoal-400/75 bg-white px-4 py-3 font-sans text-sm text-charcoal-700 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-300 transition-colors';

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      aria-busy={submitting}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-sans text-sm font-medium text-charcoal-700">
            Full Name <span className="text-brass-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-sans text-sm font-medium text-charcoal-700">
            Phone Number <span className="text-brass-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="WhatsApp preferred"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className="mb-1.5 block font-sans text-sm font-medium text-charcoal-700">
            I'm Looking For
          </label>
          <div className="relative">
            <select id="type" name="type" className={selectClasses}>
              <option value="">Select...</option>
              {propertyTypes[variant].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <div>
          <label htmlFor="budget" className="mb-1.5 block font-sans text-sm font-medium text-charcoal-700">
            Budget Range
          </label>
          <div className="relative">
            <select id="budget" name="budget" className={selectClasses}>
              <option value="">Select...</option>
              {budgetRanges[variant].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-sans text-sm font-medium text-charcoal-700">
          Tell Us More <span className="text-charcoal-400">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Any specific requirements, preferred area, timeline..."
          className={inputClasses + ' resize-none'}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-sm bg-brass-500 px-8 py-4 font-sans text-sm font-semibold text-white transition-all hover:bg-brass-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Sending...' : `${buttonText[variant]} →`}
      </button>

      <p className="text-xs text-charcoal-400">
        We respect your privacy. Your details are used only for your property requirement and will never be shared.
      </p>
    </motion.form>
  );
}
