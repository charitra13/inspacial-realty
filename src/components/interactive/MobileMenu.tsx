import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, SITE } from '../../lib/constants';

const primaryNavLinks = NAV_LINKS.filter((link) => link.href !== '/contact-us');

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative z-50 flex h-11 w-11 items-center justify-center rounded-sm"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <div className="flex w-6 flex-col gap-1.5">
          <span
            className={`block h-px w-full bg-white transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`}
          />
          <span
            className={`block h-px w-full bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-px w-full bg-white transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
          />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-950/98"
          >
            <nav id="mobile-menu" className="flex h-full flex-col items-center justify-center gap-8 px-8">
              {primaryNavLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  className="font-serif text-3xl font-semibold tracking-[0.012em] text-white transition-colors hover:text-brass-300"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={SITE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-4 inline-flex min-h-11 items-center rounded-sm bg-brass-500 px-8 py-3 font-sans text-base font-semibold text-white"
              >
                WhatsApp Us
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
