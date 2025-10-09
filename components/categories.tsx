import { Card, CardContent } from "@/components/ui/card"
import { Hash, Repeat, TrendingUp, Zap } from "lucide-react"

const categories = [
  {
    icon: Repeat,
    title: "أرقام مكررة",
    description: "أرقام تحتوي على تكرار للأرقام مثل 555 أو 777",
    count: "150+",
  },
  {
    icon: Hash,
    title: "أرقام متسلسلة",
    description: "أرقام متسلسلة بشكل تصاعدي أو تنازلي",
    count: "120+",
  },
  {
    icon: Zap,
    title: "أرقام VIP",
    description: "أرقام نادرة ومميزة جداً للشخصيات المهمة",
    count: "50+",
  },
  {
    icon: TrendingUp,
    title: "أرقام مميزة",
    description: "أرقام سهلة الحفظ ومميزة بأشكال مختلفة",
    count: "200+",
  },
]

export function Categories() {
  return (
    <section id="categories" className="bg-secondary/20 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">تصنيفات الأرقام</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            اختر التصنيف المناسب لك واعثر على رقمك المثالي
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group cursor-pointer border-border/50 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <category.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{category.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                <div className="text-sm font-semibold text-primary">{category.count} رقم متاح</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
