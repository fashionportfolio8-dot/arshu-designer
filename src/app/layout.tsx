import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "ARSHU ATELIER — Into the Wild",
  description: "An immersive luxury editorial world: a black panther in an alabaster botanical jungle, by ARSHU DESIGNER.",
  openGraph: {
    title: "ARSHU ATELIER — Into the Wild",
    description: "A quiet portrait of nature, form and mystery.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll />{children}</body></html>;
}
