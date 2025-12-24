import "./globals.css";

export const metadata = {
  title: "MXEI",
  description: "Modern Engineering & Innovation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
