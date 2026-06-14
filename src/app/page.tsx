"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn && user) {
      const isAdmin = user.publicMetadata?.role === "admin";
      if (isAdmin) {
        router.push("/appointment");
      } else {
        router.push("/sign-out");
      }
    }
  }, [isSignedIn, user, router]);

  return (
    <div className="flex justify-center items-center h-screen">
      {!isSignedIn && <p>Үргэлжлүүлэхийн тулд нэвтэрнэ үү.</p>}
    </div>
  );
}
