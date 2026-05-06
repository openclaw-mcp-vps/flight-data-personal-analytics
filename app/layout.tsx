import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightIQ — Personal Flight Analytics",
  description: "Analyze your personal flight data: carbon footprint, cost optimization, route efficiency, and travel patterns."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e95e0449-f1da-4b79-92aa-54a1216b8895"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
