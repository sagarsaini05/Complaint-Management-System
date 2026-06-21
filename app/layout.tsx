import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import MainLayout from "@/app/MainLayout";

// const inter = Inter({ 
//   subsets: ["latin"], 
//   variable: "--font-inter",
//   display: 'swap'
// });

// const poppins = Poppins({ 
//   weight: ["400", "500", "600", "700"],
//   subsets: ["latin"],
//   variable: "--font-poppins",
//   display: 'swap'
// });

export const metadata: Metadata = {
  title: "DSEU Rajokari Complaint Portal",
  description: "Official grievance portal for Delhi Skill and Entrepreneurship University (Rajokari Campus)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans bg-white text-dseu-dark antialiased`}>
        <Toaster position="top-right" />
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}
