"use client";

import { SignOutButton } from "@clerk/nextjs";
import React from "react";

export default function SignOut() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div>Зөвхөн Админ хэрэглэгч нэвтрэх эрхтэй</div>
      <div className="border-2 border-blue-500 rounded-2xl px-4 py-3 mt-4">
        <SignOutButton />
      </div>
    </div>
  );
}
