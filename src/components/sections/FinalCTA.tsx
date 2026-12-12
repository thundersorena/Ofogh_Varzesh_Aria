import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

interface FinalCTAProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
}

export function FinalCTA({
  title = 'برای انتخاب بهترین راهکار کفپوش، با ما در ارتباط باشید.',
  description = 'اگر در مرحله طراحی، تجهیز یا نوسازی یک فضای ورزشی، تجاری یا صنعتی هستید، کارشناسان افق ورزش آریا آماده راهنمایی تخصصی در انتخاب متریال متناسب با کاربری پروژه شما هستند.',
  buttonLabel = 'مشاوره و ارتباط با کارشناسان',
}: FinalCTAProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-24 bg-[#101010] text-white border-t border-white/10 arch-grid-dark"
    >
      <Container>
        <div
          data-reveal
          className="relative rounded-3xl bg-[#1A1A1A] border border-white/15 p-8 sm:p-12 lg:p-16 overflow-hidden"
        >
          {/* Architectural orange geometric corner mark */}
          <div className="absolute top-0 right-0 h-1.5 w-32 rounded-bl-full bg-[#F58220]" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#F58220]">
                <span className="h-[2px] w-6 bg-[#F58220]" aria-hidden="true" />
                <span>درخواست مشاوره و اطلاعات فنی</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.35] text-white">
                {title}
              </h2>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button to="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>{buttonLabel}</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
