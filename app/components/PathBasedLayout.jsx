// app/components/PathBasedLayout.jsx
"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TopHeader from "./TopHeader";
import StickyCTA from "./StickyCTA";

export default function PathBasedLayout({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
   const isLogin = pathname === "/login";

    const shouldHideLayout = isAdmin || isLogin;

  return (
    <>
       {!shouldHideLayout && <TopHeader />}
      {!shouldHideLayout && <Navbar />}
      <div className={!shouldHideLayout ? "pb-14 md:pb-0" : ""}>{children}</div>
      {!shouldHideLayout && <Footer />}
      {!shouldHideLayout && <StickyCTA />}
    </>
  );
}
