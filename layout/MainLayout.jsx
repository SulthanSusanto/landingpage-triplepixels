import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { brutalistMultipage } from "@/data/menu";
import React from "react";

// TODO: Move to different layout routing
function MainLayout({ children }) {
  return (
    <div className="theme-brutalist">
      <div className="page" id="top">
        <Header links={brutalistMultipage} />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
