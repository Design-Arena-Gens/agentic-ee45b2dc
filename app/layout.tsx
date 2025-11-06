import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Ember Hound Generator",
  description: "AI-inspired illustration of a dog surrounded by red flames."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
