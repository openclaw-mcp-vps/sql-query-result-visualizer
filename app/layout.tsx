import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SQL Query Result Visualizer — Turn SQL results into charts instantly",
  description: "Paste SQL query results and get interactive charts, graphs, and tables with one click. Built for data analysts and product managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ed7e6460-f49e-4e7a-bf0a-84ff3022d7b9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
