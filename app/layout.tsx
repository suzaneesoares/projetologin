import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Proejto Login",
  description: "criando meu primeiro projeto com o back end",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
