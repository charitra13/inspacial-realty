import { motion } from 'framer-motion';

const lines = ['Your Space.', 'Your Standard.', 'Your Ahmedabad.'];

export default function HeroTextAnimation() {
  return (
    <div className="space-y-1 md:space-y-2">
      {lines.map((line, i) => (
        <motion.div
          key={line}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3 + i * 0.2,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <span className="font-serif text-4xl font-bold leading-[0.92] tracking-[0.008em] text-white sm:text-5xl md:text-6xl lg:text-display">
            {line}
          </span>
        </motion.div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/84 md:text-body-lg"
      >
        West Ahmedabad's most trusted real estate consultants — where three decades of
        family expertise meet a new generation of thinking.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="mt-8 flex flex-col gap-4 sm:flex-row"
      >
        <a
          href="/residential-properties-ahmedabad"
          className="inline-flex min-h-11 items-center justify-center rounded-sm bg-brass-500 px-8 py-4 font-sans text-sm font-semibold text-white transition-all hover:bg-brass-600"
        >
          Explore Homes
        </a>
        <a
          href="/commercial-property-ahmedabad"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-white/65 px-8 py-4 font-sans text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
        >
          Explore Commercial
        </a>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="mt-6 font-sans text-xs italic text-white/80"
      >
        Ambli · Thaltej · South Bopal · Shela · SG Highway · Bodakdev · Satellite · SP Ring Road & across Ahmedabad
      </motion.p>
    </div>
  );
}
