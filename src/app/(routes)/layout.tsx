import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import React from "react";
interface RoutesLayoutProps {
  children: React.ReactNode;
}

function RoutesLayout({ children }: RoutesLayoutProps) {
  return (
    <div>
      <Header />
      <div className="min-h-screen\">{children}</div>
      <Footer />
    </div>
  );
}

export default RoutesLayout;
