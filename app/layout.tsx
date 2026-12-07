import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"

import { cn } from '@/lib/utils'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700']
});

// const geistMono = Plus_Jakarta_Sans({
//   variable: "--font-sans",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "CarePulse",
  description: "a healthcare management system",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className={cn('min-h-screen bg-dark-300 font-sans antialiased', fontSans.variable)}>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"

        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
