import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spray Wall Gallery",
  description: "Interactive community spray wall gallery for Divyanshu Singh's portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SprayWallLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
