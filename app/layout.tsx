import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.techaura.io"),
  title:
    "Tech Aura Pte Limited | ICT, Security, Software and Digital Solutions for Fiji and Micronesia",
  description:
    "Tech Aura provides security systems, software, workflow automation, HRMS, POS, cybersecurity, and managed ICT solutions for Fiji and the wider Micronesian market.",
  keywords: [
    "Tech Aura Fiji",
    "ICT company Fiji",
    "ICT company Micronesia",
    "Matrix Comsec Fiji",
    "Access Control Fiji",
    "Time Attendance Fiji",
    "CCTV Micronesia",
    "PBX Micronesia",
    "Digital transformation Micronesia",
    "POS Fiji",
    "Custom Software Fiji",
    "Website Development Fiji",
    "Cybersecurity Fiji",
  ],
  openGraph: {
    title: "Tech Aura Pte Limited",
    description:
      "Premium ICT, security, software, and digital transformation solutions for Fiji and the wider Micronesian market.",
    url: "https://www.techaura.io",
    siteName: "Tech Aura",
    images: [
      {
        url: "/brand/techaura-logo-color.png",
        width: 1200,
        height: 630,
        alt: "Tech Aura logo",
      },
    ],
    locale: "en_FJ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Aura Pte Limited",
    description:
      "Premium ICT, software, POS, Matrix Comsec, cybersecurity, and digital transformation solutions for Fiji businesses.",
    images: ["/brand/techaura-logo-color.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
