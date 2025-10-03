'use client';

import { usePathname } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Pages that should not have navbar and footer
  const authPages = ['/login', '/forgot-password', '/get-started'];
  const isAuthPage = authPages.includes(pathname);

  return (
    <>
      {!isAuthPage && <Navbar />}
      <main>
        {children}
      </main>
      {!isAuthPage && <Footer />}
    </>
  );
}