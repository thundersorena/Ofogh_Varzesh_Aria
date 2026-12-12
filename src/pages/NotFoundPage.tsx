import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { PageMeta } from '../components/ui/PageMeta';

export function NotFoundPage() {
  return (
    <div className="pt-36 pb-24 bg-[#F7F7F5] text-[#111111] min-h-[70vh] flex items-center">
      <PageMeta
        title="صفحه یافت نشد | افق ورزش آریا"
        description="نشانی درخواستی در وب‌سایت افق ورزش آریا یافت نشد."
      />
      <Container>
        <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#111111]/12 p-10 sm:p-12 text-center space-y-5">
          <span className="font-mono text-4xl font-bold text-[#F58220] tabular-nums">404</span>
          <h1 className="text-2xl font-bold text-[#111111]">صفحه مورد نظر یافت نشد</h1>
          <p className="text-sm text-[#555555] leading-relaxed">
            نشانی واردشده موجود نیست. می‌توانید از دکمه‌های زیر به صفحه اصلی یا کاتالوگ محصولات
            بازگردید.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="primary" size="md">
              صفحه اصلی
            </Button>
            <Button to="/products" variant="outline-dark" size="md">
              محصولات
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
