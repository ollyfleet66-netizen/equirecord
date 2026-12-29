import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "EquiRecord | Your horse, all in one place", description: "A simple, secure home for your horse’s documents, photographs and history." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-GB"><body>{children}</body></html>; }
