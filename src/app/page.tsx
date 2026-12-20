import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Home from "@/components/Home";
import { TOTAL_PLATFORMS } from "@/lib/engine";

export default function Page() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="flex-1" />}>
        <Home platforms={TOTAL_PLATFORMS} />
      </Suspense>
      <Footer />
    </>
  );
}
