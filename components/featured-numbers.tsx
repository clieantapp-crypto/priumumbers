import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp } from "lucide-react";

const featuredNumbers = [
  { number: "0555555555", price: "15,000", category: "متسلسل", featured: true },
  { number: "0500000000", price: "22,500", category: "أصفار", featured: true },
  { number: "0544444444", price: "13,500", category: "مكرر", featured: false },
  {
    number: "0512345678",
    price: "10,500",
    category: "متسلسل",
    featured: false,
  },
  { number: "0599999999", price: "19,500", category: "مكرر", featured: true },
  { number: "0511111111", price: "16,500", category: "مكرر", featured: false },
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
