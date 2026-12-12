import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, Menu, X } from 'lucide-react';
import { COUPLE } from '../data/weddingData';

const NAV_LINKS = [
  { label: 'आशीर्वाद', href: '#blessings' },
  { label: 'हमारी कहानी', href: '#story' },
  { label: 'समारोह', href: '#events' },
  { label: 'शुभ घड़ी', href: '#countdown' },
  { label: 'चित्र दीर्घा', href: '#gallery' },
  { label: 'निमंत्रण', href: '#invitation' },
  { label: 'विवाह स्थल', href: '#location' },
];

export default function Navbar({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FDF8F4]/95 backdrop-blur-md border-b border-[#C5A46D]/30 shadow-[0_8px_30px_rgba(85,64,46,0.08)] py-3'
          : 'bg-[#FDF8F4]/78 backdrop-blur-md border-b border-[#C5A46D]/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-full shrink-0"
          aria-label="स्वप्निल एवं तपस्वी मुख्य पृष्ठ"
        >
          <span className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C5A46D] text-[#711F2C] bg-[#FAF6EE] font-display text-xs">
            स्व<span className="text-[#C5A46D] mx-0.5">&amp;</span>त
          </span>
          <span className="hidden sm:inline font-display text-lg text-[#711F2C]">
            {COUPLE.groom} एवं {COUPLE.bride}
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-5" aria-label="मुख्य नेविगेशन">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-serif text-[#55402E] hover:text-[#711F2C] transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C5A46D] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-serif text-xs transition-all duration-300 border border-[#C5A46D]/60 text-[#711F2C] bg-[#FAF6EE] hover:bg-[#EFE6D6] cursor-pointer"
            >
              <MailOpen className="w-3.5 h-3.5 text-[#C5A46D]" />
              लिफ़ाफ़ा पुनः देखें
            </button>
          )}

          <a
            href="#rsvp"
            className="px-5 py-2 rounded-full font-serif text-xs font-medium transition-all duration-300 border bg-[#711F2C] text-[#F8F3E9] border-[#711F2C] hover:bg-[#570E19] shadow-sm"
          >
            स्वीकृति भेजें
          </a>
        </nav>

        <div className="flex xl:hidden items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              aria-label="निमंत्रण पुनः देखें"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#C5A46D]/55 text-[#711F2C] bg-[#FAF6EE] font-serif text-xs transition-colors cursor-pointer"
            >
              <MailOpen className="w-3 h-3 text-[#C5A46D]" />
              <span className="hidden sm:inline">पुनः देखें</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
            className="p-2 rounded-full border border-[#C5A46D]/45 text-[#711F2C] bg-[#FAF6EE] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            aria-label="मोबाइल नेविगेशन"
            className="xl:hidden bg-[#F8F3E9]/98 backdrop-blur-lg border-b border-[#C5A46D]/30 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col items-center gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-base text-[#55402E] hover:text-[#711F2C] py-1"
                >
                  {link.label}
                </a>
              ))}
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C5A46D]/60 text-[#711F2C] font-serif text-sm cursor-pointer"
                >
                  <MailOpen className="w-3.5 h-3.5" />
                  निमंत्रण लिफ़ाफ़ा पुनः देखें
                </button>
              )}
              <a
                href="#rsvp"
                onClick={() => setMobileOpen(false)}
                className="mt-1 w-full max-w-xs text-center px-6 py-3 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-sm"
              >
                उपस्थिति दर्ज करें
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
