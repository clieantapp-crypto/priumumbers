import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Suspense } from "react"



export const metadata: Metadata = {
  title: "أرقام مميزة - أفضل الأرقام المميزة",
  description: "اكتشف مجموعة واسعة من الأرقام المميزة والمتسلسلة بأفضل الأسعار",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body >
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
