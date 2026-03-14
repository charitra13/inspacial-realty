import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Testimonial } from '../../data/testimonials';

interface Props {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: Props) {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPlay, testimonials.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className="mx-auto max-w-3xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Quote icon */}
            <svg className="mx-auto mb-6 h-10 w-10 text-brass-500/55" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <blockquote className="font-serif text-xl leading-relaxed text-charcoal-700 italic md:text-2xl">
              &ldquo;{testimonials[current].quote}&rdquo;
            </blockquote>

            <div className="mt-8">
              <p className="font-sans text-sm font-semibold text-charcoal-900">
                — {testimonials[current].name}
                {testimonials[current].location && `, ${testimonials[current].location}`}
              </p>
              <p className="mt-1 font-sans text-xs text-charcoal-400">
                {testimonials[current].type}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="mt-10 flex justify-center gap-3">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300"
            aria-label={`Go to testimonial ${i + 1}`}
            aria-current={i === current}
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-brass-500' : 'w-2 bg-charcoal-300/75'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
