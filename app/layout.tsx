import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventory",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "monospace", maxWidth: 800, margin: "40px auto", padding: "0 20px" }}>
        {children}
      </body>
    </html>
  );
}
