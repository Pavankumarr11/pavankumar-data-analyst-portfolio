import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Pavankumar Guntoju | Data Analyst Portfolio",
  description:
    "Data Analyst skilled in SQL, Python, Power BI, and AI-driven analytics. Focused on transforming data into actionable business insights.",
  metadataBase: new URL("https://your-vercel-domain.vercel.app"), // change after deploy
  authors: [{ name: "Pavankumar Guntoju" }],
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Pavankumar Guntoju | Data Analyst",
    description:
      "Portfolio showcasing data analytics projects, dashboards, business insights, and AI-assisted analysis.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-slate-950 text-slate-100`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
