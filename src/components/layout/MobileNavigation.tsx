import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../../data/site';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { Button } from '../ui/Button';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const location = useLocation();
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: reduced ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reduced ? 0 : '100%' }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 bottom-0 right-0 w-full max-w-sm rounded-l-3xl bg-[#101010] border-l border-white/10 flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link
                  to="/"
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 text-lg font-bold text-white whitespace-nowrap"
                >
                  <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#F58220]" aria-hidden="true" />
                  <span>{SITE_CONFIG.brand.fa}</span>
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بستن منو"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="ناوبری موبایل" className="mt-8 flex flex-col gap-2">
                {SITE_CONFIG.navigation.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        'flex min-h-[48px] items-center justify-between px-4 py-3 rounded-xl border transition-colors',
                        active
                          ? 'border-[#F58220] bg-[#1A1A1A] text-[#F58220]'
                          : 'border-white/5 text-white/85 hover:border-white/20 hover:text-white',
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums text-white/40">
                          0{idx + 1}
                        </span>
                        <span className="text-base font-medium">{item.label}</span>
                      </div>
                      <ArrowLeft className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 space-y-5">
              <div className="space-y-1.5 text-xs text-white/60">
                <p className="font-medium text-white/80">{SITE_CONFIG.brand.en}</p>
                <p>{SITE_CONFIG.contactPlaceholders.phone}</p>
                <p>{SITE_CONFIG.contactPlaceholders.email}</p>
              </div>
              <Button to="/contact" variant="primary" size="lg" className="w-full" onClick={onClose}>
                درخواست مشاوره و ارتباط
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
