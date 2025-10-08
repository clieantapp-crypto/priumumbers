import { Button } from "@/components/ui/button";
import { Phone, Search } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <img src="/next.svg" className=" w-20 h-20 text-primary-foreground" />
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#featured"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            الأرقام المميزة
          </a>
          <a
            href="#categories"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            التصنيفات
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            كيف يعمل
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            تواصل معنا
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            ابدأ الآن
          </Button>
        </div>
      </div>
    </header>
  );
}
