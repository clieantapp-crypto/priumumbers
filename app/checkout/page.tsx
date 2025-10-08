"use client";

import type React from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Phone,
  CreditCard,
  User,
  Mail,
  MapPin,
  CheckCircle2,
  Wallet,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const phoneNumber = searchParams.get("number") || "0555555555";
  const price = searchParams.get("price") || "15,000";
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"knet" | "reserve">(
    "knet"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === "knet") {
      // Simulate redirect to Knet gateway
      window.location.href = `https://knet.com.kw/payment?amount=${price}&ref=${phoneNumber}`;
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  if (isComplete) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">
              {paymentMethod === "reserve"
                ? "تم حجز الرقم بنجاح!"
                : "تم الطلب بنجاح!"}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              {paymentMethod === "reserve"
                ? "شكراً لك! تم حجز الرقم. سيتم التواصل معك لترتيب موعد الاستلام والدفع"
                : "شكراً لك! سيتم التواصل معك قريباً لإتمام عملية نقل الرقم"}
            </p>
            <div className="mb-8 rounded-lg bg-secondary/20 p-6">
              <div className="mb-2 text-sm text-muted-foreground">
                رقمك المميز
              </div>
              <div
                className="font-mono text-3xl font-bold text-primary"
                dir="ltr"
              >
                {phoneNumber}
              </div>
            </div>
            <Button asChild size="lg">
              <a href="/">العودة للرئيسية</a>
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const displayPrice = paymentMethod === "reserve" ? "5" : price;
  const isReserveMode = paymentMethod === "reserve";

  return (
    <main className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            إتمام الطلب
          </h1>
          <p className="text-lg text-muted-foreground">
            أكمل البيانات لحجز رقمك المميز
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  ملخص الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-secondary/20 p-4">
                  <div className="mb-2 text-sm text-muted-foreground">
                    الرقم المختار
                  </div>
                  <div
                    className="font-mono text-2xl font-bold text-foreground"
                    dir="ltr"
                  >
                    {phoneNumber}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {isReserveMode ? "رسوم الحجز" : "سعر الرقم"}
                    </span>
                    <span className="font-semibold">{displayPrice} د.ك</span>
                  </div>
                  {isReserveMode && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        المبلغ المتبقي
                      </span>
                      <span className="font-semibold">
                        {Number.parseFloat(price.replace(/,/g, "")) - 5} د.ك
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">رسوم الخدمة</span>
                    <span className="font-semibold">مجاناً</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span className="text-lg font-bold">
                    {isReserveMode ? "المبلغ المطلوب الآن" : "المجموع"}
                  </span>
                  <span className="text-2xl font-bold text-primary">
                    {displayPrice} د.ك
                  </span>
                </div>

                {isReserveMode ? (
                  <Badge
                    variant="outline"
                    className="w-full justify-center border-amber-500/20 bg-amber-500/5 py-2 text-amber-700"
                  >
                    ادفع المتبقي عند الاستلام
                  </Badge>
                ) : (
                  <Badge
                    variant="outline"
                    className="w-full justify-center border-primary/20 bg-primary/5 py-2 text-primary"
                  >
                    ضمان استرجاع المبلغ خلال 7 أيام
                  </Badge>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    المعلومات الشخصية
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">الاسم الأول</Label>
                      <Input id="firstName" placeholder="أحمد" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">اسم العائلة</Label>
                      <Input id="lastName" placeholder="محمد" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@email.com"
                        className="pr-10"
                        required
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف الحالي</Label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="05xxxxxxxx"
                        className="pr-10"
                        required
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">العنوان</Label>
                    <div className="relative">
                      <MapPin className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="address"
                        placeholder="المدينة، المنطقة"
                        className="pr-10"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    معلومات الدفع
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Label>طريقة الدفع</Label>
                    <div className="grid grid-cols-2ذ gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("knet")}
                        className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 p-4 transition-all ${
                          paymentMethod === "knet"
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border bg-background hover:border-primary/50"
                        }`}
                      >
                        <img src="/jpo.jpg" alt="logo" width={30} />
                        <span className="text-sm font-semibold">كي نت</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("reserve")}
                        className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 p-4 transition-all ${
                          paymentMethod === "reserve"
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border bg-background hover:border-primary/50"
                        }`}
                      >
                        <Wallet className="h-5 w-5" />
                        <span className="text-sm font-semibold">
                          حجز ودفع لاحقاً
                        </span>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === "knet" ? (
                    <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-6 text-center">
                      <div className="flex justify-center">
                        <img
                          src="/jpo.jpg"
                          alt="lgo"
                          width={60}
                          className="rounded"
                        />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-foreground">
                        الدفع عبر كي نت
                      </h3>
                      <p className="mb-4 text-sm text-muted-foreground">
                        سيتم تحويلك إلى بوابة كي نت الآمنة لإتمام عملية الدفع
                      </p>
                      <Badge
                        variant="outline"
                        className="border-primary/20 bg-background"
                      >
                        دفع آمن ومشفر 100%
                      </Badge>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-lg border-2 border-amber-500/20 bg-amber-500/5 p-6">
                        <h3 className="mb-3 text-lg font-bold text-foreground">
                          احجز الآن وادفع عند الاستلام
                        </h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                            <span>ادفع 5 دينار فقط لتأكيد حجز الرقم</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                            <span>سيتم حجز الرقم لك لمدة 48 ساعة</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                            <span>ادفع المبلغ المتبقي عند استلام الرقم</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                            <span>
                              يمكنك الدفع نقداً أو بالبطاقة عند الاستلام
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-lg text-primary-foreground hover:bg-primary/90"
                disabled={isProcessing}
              >
                {isProcessing
                  ? "جاري المعالجة..."
                  : paymentMethod === "knet"
                  ? "الانتقال لبوابة كي نت"
                  : paymentMethod === "reserve"
                  ? `تأكيد الحجز - ${displayPrice} د.ك`
                  : `إتمام الدفع - ${displayPrice} د.ك`}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                بالضغط على الزر أعلاه، أنت توافق على شروط الخدمة وسياسة الخصوصية
              </p>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
