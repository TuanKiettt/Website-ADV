import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "ADV DIGITAL — Editorial Red / V3",
  description:
    "A creative technology partner that brings ideas, strategy and digital solutions together to create real business impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <StoreProvider>
          <Navbar />
          <main id="home" className="flex-1">
            <Container>{children}</Container>
          </main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
