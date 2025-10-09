import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp } from "lucide-react";

const featuredNumbers = [
  { number: "71111333", price: "70", category: "متسلسل", featured: true },
  { number: "71111222", price: "70", category: "متسلسل", featured: true },
  { number: "71111444", price: "70", category: "متسلسل", featured: true },
  { number: "71111666", price: "70", category: "متسلسل", featured: true },
  { number: "71111555", price: "70", category: "متسلسل", featured: true },
  { number: "71111999", price: "70", category: "متسلسل", featured: true },
  { number: "71997199", price: "70", category: "متسلسل", featured: true },
  { number: "71197119", price: "70", category: "متسلسل", featured: true },
  { number: "71719191", price: "70", category: "متسلسل", featured: true },
  { number: "71199119", price: "70", category: "متسلسل", featured: true },
  { number: "72227772", price: "70", category: "متسلسل", featured: true },
  { number: "71117771", price: "70", category: "متسلسل", featured: true },
  { number: "71111125", price: "70", category: "متسلسل", featured: true },
  { number: "71111177", price: "70", category: "متسلسل", featured: true },
  { number: "71111199", price: "70", category: "متسلسل", featured: true },
  { number: "71111144", price: "70", category: "متسلسل", featured: true },
  { number: "71111133", price: "70", category: "متسلسل", featured: true },
  { number: "71111130", price: "70", category: "متسلسل", featured: true },
  { number: "71111105", price: "70", category: "متسلسل", featured: true },
  { number: "71111120", price: "70", category: "متسلسل", featured: true },
  { number: "71111122", price: "70", category: "متسلسل", featured: true },
  // --- Added numbers ---
  { number: "71111888", price: "70", category: "متسلسل", featured: true },
  { number: "71111777", price: "70", category: "متسلسل", featured: true },
  { number: "71111911", price: "70", category: "متسلسل", featured: true },
  { number: "71112211", price: "70", category: "متسلسل", featured: true },
  { number: "71113311", price: "70", category: "متسلسل", featured: true },
  { number: "71115511", price: "70", category: "متسلسل", featured: true },
  { number: "71116611", price: "70", category: "متسلسل", featured: true },
  { number: "71118811", price: "70", category: "متسلسل", featured: true },
  { number: "71119911", price: "70", category: "متسلسل", featured: true },
  { number: "71117711", price: "70", category: "متسلسل", featured: true },
  { number: "71112222", price: "70", category: "متسلسل", featured: true },
  { number: "71113333", price: "70", category: "متسلسل", featured: true },
  { number: "71114444", price: "70", category: "متسلسل", featured: true },
  { number: "71115555", price: "70", category: "متسلسل", featured: true },
  { number: "71116666", price: "70", category: "متسلسل", featured: true },
  { number: "71117777", price: "70", category: "متسلسل", featured: true },
  { number: "71118888", price: "70", category: "متسلسل", featured: true },
  { number: "71119999", price: "70", category: "متسلسل", featured: true },
  { number: "72221122", price: "70", category: "متسلسل", featured: true },
  { number: "73337733", price: "70", category: "متسلسل", featured: true },
];

export function FeaturedNumbers() {
  return (
    <section id="featured" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 gap-1.5 border-primary/20 bg-primary/5 text-primary"
          >
            <Star className="h-3.5 w-3.5 fill-primary" />
            الأرقام المميزة
          </Badge>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            أفضل الأرقام المتاحة
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            اختر من بين مجموعة مختارة من أفضل الأرقام المميزة المتاحة حالياً
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredNumbers.map((item, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              {item.featured && (
                <div className="absolute left-4 top-4 z-10">
                  <Badge className="gap-1 bg-accent text-accent-foreground">
                    <TrendingUp className="h-3 w-3" />
                    مميز
                  </Badge>
                </div>
              )}

              <CardContent className="p-6">
                <div className="mb-4">
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {item.category}
                  </Badge>
                  <div
                    className="font-mono text-3xl font-bold tracking-wider text-foreground md:text-4xl"
                    dir="ltr"
                  >
                    {item.number}
                  </div>
                </div>

                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-primary">
                    {item.price}
                  </span>
                  <span className="text-sm text-muted-foreground">ر.ع</span>
                </div>

                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <a
                    href={`/checkout?number=${item.number}&price=${item.price}`}
                  >
                    اطلب الآن
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="gap-2 bg-transparent">
            عرض جميع الأرقام
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 19l-7-7 7-7"
      />
    </svg>
  );
}
