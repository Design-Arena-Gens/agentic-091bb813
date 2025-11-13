import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fjalë nga Abdullah ibn Mubarak për lotin",
  description:
    "Përzgjedhje e thënieve dhe rrëfimeve autentike nga Abdullah ibn Mubarak rreth lotit dhe përulësisë, me përkthim në gjuhën shqipe dhe burime besnike.",
  openGraph: {
    title: "Fjalë nga Abdullah ibn Mubarak për lotin",
    description:
      "Thënie dhe rrëfime rreth lotit dhe përulësisë nga dijetari i madh Abdullah ibn Mubarak, të shoqëruara me burime dhe përkthim në gjuhën shqipe.",
    type: "website",
    locale: "sq_AL",
    url: "https://agentic-091bb813.vercel.app"
  },
  twitter: {
    card: "summary_large_image",
    title: "Fjalë nga Abdullah ibn Mubarak për lotin",
    description:
      "Antologji e shkurtër e thënieve dhe rrëfimeve rreth lotit nga Abdullah ibn Mubarak."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq" className="scroll-smooth">
      <body className="bg-sand-50 text-sand-900 font-body antialiased">
        {children}
      </body>
    </html>
  );
}
