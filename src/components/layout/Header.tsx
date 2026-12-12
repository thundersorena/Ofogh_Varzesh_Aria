import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import { cn } from '../../lib/utils';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [raised, setRaised] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      setRaised(currentY > 24);

      const hasFocusWithin = headerRef.current?.contains(document.activeElement);
      if (currentY < 140 || delta < -6 || hasFocusWithin || mobileOpen) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      }

      if (Math.abs(delta) > 6) {
        lastScrollY.current = currentY;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [location.pathname]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        ref={headerRef}
        onFocus={() => setHidden(false)}
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b will-change-transform',
          raised
            ? 'bg-[#101010]/95 backdrop-blur-md border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
            : 'bg-gradient-to-b from-[#101010]/90 to-[#101010]/40 border-transparent',
          hidden ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <Container>
          <div className="flex h-16 lg:h-[72px] items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark (Single line, right side in RTL) */}
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58220]"
            >
              <span
                className="inline-block h-3 w-3 bg-[#F58220] rotate-45 shrink-0"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.brand.fa}</span>
            </Link>

            {/* Zone 2: Navigation Links (Desktop) */}
            <nav
              aria-label="منوی اصلی"
              className="hidden lg:flex items-center gap-7 text-sm font-medium"
            >
              {SITE_CONFIG.navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      'relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58220]',
                      active ? 'text-[#F58220]' : 'text-white/85 hover:text-white',
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        'absolute bottom-0 inset-x-0 h-[2px] bg-[#F58220] transition-transform duration-200 origin-right',
                        active ? 'scale-x-100' : 'scale-x-0',
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <Button
                to={SITE_CONFIG.headerCta.href}
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
              >
                {SITE_CONFIG.headerCta.label}
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="باز کردن منوی ناوبری"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#F58220] hover:text-[#F58220] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
