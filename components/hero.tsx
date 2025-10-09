import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-secondary/20">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] h-96 w-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-[30%] right-[-10%] h-96 w-96 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] h-96 w-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            <span>أفضل الأرقام المميزة في السلطنة</span>
          </div>

          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            اختر رقمك المميز
            <span className="block text-primary">بكل سهولة</span>
          </h1>

          <p className="mb-10 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            مجموعة واسعة من الأرقام المميزة والمتسلسلة والمكررة بأفضل الأسعار.
            اختر رقمك المثالي الآن وميز نفسك
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            '
            <a href="#featured">
              '{" "}
              <Button
                size="lg"
                className="h-12 gap-2 bg-primary px-8 text-base font-medium text-primary-foreground hover:bg-primary/90"
              >
                تصفح الأرقام المميزة
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </a>
            <a href="#featured">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base font-medium bg-transparent"
              >
                تواصل معنا
              </Button>
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border/40 pt-8">
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-primary md:text-4xl">
                500+
              </div>
              <div className="text-sm text-muted-foreground">رقم مميز</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-primary md:text-4xl">
                1000+
              </div>
              <div className="text-sm text-muted-foreground">عميل سعيد</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-primary md:text-4xl">
                24/7
              </div>
              <div className="text-sm text-muted-foreground">دعم فني</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
