import { Card, CardContent } from "@/components/ui/card"
import { Search, CreditCard, Phone } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "ابحث عن رقمك",
    description: "تصفح مجموعتنا الواسعة من الأرقام المميزة واختر ما يناسبك",
    step: "01",
  },
  {
    icon: CreditCard,
    title: "أتمم عملية الشراء",
    description: "اختر طريقة الدفع المناسبة وأكمل عملية الشراء بأمان",
    step: "02",
  },
  {
    icon: Phone,
    title: "احصل على رقمك",
    description: "سنقوم بتفعيل رقمك وتسليمه لك في أسرع وقت ممكن",
    step: "03",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">كيف يعمل</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            احصل على رقمك المميز في ثلاث خطوات بسيطة
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="relative border-border/50">
              <CardContent className="p-8">
                <div className="absolute left-6 top-6 text-6xl font-bold text-primary/10">{step.step}</div>
                <div className="relative">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
