import type { Metadata } from "next";
import "@/styles.css";

export const metadata: Metadata = {
  title: "School Petal",
  description: "School operations platform landing page",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}