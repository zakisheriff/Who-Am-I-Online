"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

/** Home shows Blog; every other page shows Search, which leads home. */
export default function NavLinks({ pill }: { pill: string }) {
  const home = usePathname() === "/";
  return home ? (
    <Link href="/blog" className={pill}>
      Blog
    </Link>
  ) : (
    <Link href="/" className={pill}>
      <Icon name="search" size={15} />
      Search
    </Link>
  );
}
