// components/ActiveLink.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface ActiveLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  exact?: boolean;
}

export default function ActiveLink({
  href,
  children,
  className = "",
  activeClassName = "text-white bg-blue-500 hover:text-blue-500",
  exact = false,
}: ActiveLinkProps) {
  const pathname = usePathname();

  // Яг тохирч байгаа эсвэл эхлэл замыг шалгах
  const isActive = exact
    ? pathname === href
    : pathname === href || (href !== "/" && pathname.startsWith(href));

  // Идэвхтэй class-ийг нэмэх
  const finalClassName = isActive
    ? `${className} ${activeClassName}`.trim()
    : className;

  return (
    <Link href={href} className={finalClassName}>
      {children}
    </Link>
  );
}
