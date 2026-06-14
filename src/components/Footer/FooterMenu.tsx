"use client";

import { motion } from "framer-motion";
import { CalendarDays, LogOut, Plus, Search, Users } from "lucide-react";
import ActiveLink from "@/components/shared/ActiiveLink";
import { useCreateDialogStore } from "@/app/stores/task-create-dialog-store";
import { useClerk } from "@clerk/nextjs";
import { Suspense } from "react";
import { useEmployeeStore } from "@/app/stores/employee-store";

export default function FooterMenu() {
  const { signOut } = useClerk(); // 👈 signOut function
  const openTaskDialog = useCreateDialogStore(
    (state) => state.toggleTaskDialog
  );
  const { selectedEmployeeId } = useEmployeeStore();

  return (
    <Suspense fallback={<div>Цэсийг ачааллаж байна...</div>}>
      <div className="flex justify-between items-center bg-white border-t-gray-200 border-t-[1px] py-2">
        <div className="flex gap-4 text-blue-500">
          <ActiveLink
            href="/appointment"
            className="flex flex-col items-center justify-center border rounded-2xl w-14 h-14 hover:bg-gray-100 cursor-pointer"
            exact={false}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <CalendarDays size={24} />
            </motion.div>
          </ActiveLink>
          <ActiveLink
            href="/employee"
            className="flex flex-col items-center justify-center border rounded-2xl w-14 h-14 hover:bg-gray-100 cursor-pointer"
            exact={true}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Users size={24} />
            </motion.div>
          </ActiveLink>
          <ActiveLink
            href="/search"
            className="flex flex-col items-center justify-center border rounded-2xl w-14 h-14 hover:bg-gray-100 cursor-pointer"
            exact={true}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Search size={24} />
            </motion.div>
          </ActiveLink>

          {/* LogOut button — not a link */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => signOut()} // 👈 call signOut here
            className="flex flex-col items-center justify-center border rounded-2xl w-14 h-14 hover:bg-gray-100 cursor-pointer"
          >
            <LogOut size={24} />
          </motion.div>
        </div>

        {selectedEmployeeId && (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openTaskDialog}
            className="flex justify-center items-center w-14 h-14 bg-accent border-2 rounded-full hover:bg-blue-500 hover:text-white cursor-pointer"
          >
            <Plus className="w-10 h-10 block" />
          </motion.div>
        )}
      </div>
    </Suspense>
  );
}
