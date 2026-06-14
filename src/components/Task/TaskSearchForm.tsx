"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { addMonths, subMonths } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { useTaskSearchStore } from "@/app/stores/useTaskSearchStore";
import { APP_TIMEZONE } from "@/lib/app-timezone";

const SearchSchema = z
  .object({
    customer: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.startDate) <= new Date(data.endDate);
      }
      return true;
    },
    {
      message: "Эхлэх огноо дуусах огнооноос хожуу байж болохгүй",
      path: ["endDate"],
    }
  );

type SearchFormValues = z.infer<typeof SearchSchema>;

export default function TaskSearchForm() {
  const { setSearchTerm, setStartDate, setEndDate, setCurrentPage } =
    useTaskSearchStore();

  // Default огноог Asia/Ulaanbaatar цагийн бүст тохируулах
  const today = new Date();
  const defaultStartDate = formatInTimeZone(
    subMonths(today, 1),
    APP_TIMEZONE,
    "yyyy-MM-dd"
  );
  const defaultEndDate = formatInTimeZone(
    addMonths(today, 1),
    APP_TIMEZONE,
    "yyyy-MM-dd"
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(SearchSchema),
    defaultValues: {
      customer: "",
      startDate: defaultStartDate,
      endDate: defaultEndDate,
    },
  });

  const onSubmit = (data: SearchFormValues) => {
    setSearchTerm(data.customer || "");
    setStartDate(data.startDate || undefined);
    setEndDate(data.endDate || undefined);
    setCurrentPage(1);
    toast.success("Хайлт амжилттай");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4 py-4 max-w-5xl mx-auto"
    >
      <div className="grid gap-2">
        <Label htmlFor="customer">Утасны дугаар</Label>
        <Input
          id="customer"
          {...register("customer")}
          placeholder="Үйлчлүүлэгчийн дугаарыг оруулна уу"
        />
        {errors.customer && (
          <p className="text-red-500 text-sm">{errors.customer.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="startDate">Эхлэх огноо</Label>
          <Input
            id="startDate"
            type="date"
            {...register("startDate")}
            placeholder="Эхлэх огноо"
          />
          {errors.startDate && (
            <p className="text-red-500 text-sm">{errors.startDate.message}</p>
          )}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="endDate">Дуусах огноо</Label>
          <Input
            id="endDate"
            type="date"
            {...register("endDate")}
            placeholder="Дуусах огноо"
          />
          {errors.endDate && (
            <p className="text-red-500 text-sm">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      <Button type="submit">Хайх</Button>
    </form>
  );
}
