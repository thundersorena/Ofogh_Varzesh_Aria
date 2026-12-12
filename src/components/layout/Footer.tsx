import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import { FLOORING_CATEGORIES } from '../../data/categories';
import { Container } from '../ui/Container';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101010] text-white border-t border-white/10">
      <Container>
        <div className="py-14 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-bold text-white">
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#F58220]" aria-hidden="true" />
              <span>{SITE_CONFIG.brand.fa}</span>
            </Link>
            <p className="text-xs font-mono tracking-wider text-white/45">
              {SITE_CONFIG.brand.en}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.shortIntro}
            </p>
            <p className="text-xs text-white/45 leading-relaxed max-w-sm">
              {SITE_CONFIG.footer.placeholderNote}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="hover:text-[#F58220] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">دسته‌بندی‌های نمونه</h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {FLOORING_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="hover:text-[#F58220] transition-colors inline-block py-0.5"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">اطلاعات تماس (نمونه)</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.contactPlaceholders.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm" dir="ltr">
                  {SITE_CONFIG.contactPlaceholders.email}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.contactPlaceholders.address}</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-white/55">
              {SITE_CONFIG.socialLinks.map((social) => (
                <Link
                  key={social.id}
                  to="/contact"
                  className="hover:text-[#F58220] transition-colors"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>{SITE_CONFIG.footer.copyright}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full text-white/75 hover:text-[#F58220] transition-colors py-2 px-4 border border-white/15 hover:border-[#F58220] cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
