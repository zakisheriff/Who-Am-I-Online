import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

/** Shell for text pages: header, a readable column and the footer. */
export default function Page({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <>
      <Header />
      <main className={`relative z-10 mx-auto w-full flex-1 px-5 pb-16 pt-6 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</main>
      <Footer />
    </>
  );
}
