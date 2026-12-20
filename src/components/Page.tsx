import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

/** Shell for text pages: header, a readable column and the footer. */
export default function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-6">{children}</main>
      <Footer />
    </>
  );
}
