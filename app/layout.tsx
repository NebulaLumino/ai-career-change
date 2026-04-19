import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Career Change Impact Calculator",
  description: "Calculate the financial and professional impact of a career change with AI",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
