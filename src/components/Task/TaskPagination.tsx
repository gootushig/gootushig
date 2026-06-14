// app/components/TaskPagination.tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useTaskListStore } from "@/app/stores/useTaskListStore";
import React from "react";

interface TaskPaginationProps {
  totalPages: number;
}

export default function TaskPagination({ totalPages }: TaskPaginationProps) {
  const { currentPage, setCurrentPage } = useTaskListStore();

  // Хэрэв хуудас 1-ээс бага байвал 1, хэрэв нийт хуудаснаас их байвал сүүлийн хуудсыг авна
  const safeCurrentPage = Math.max(1, Math.min(currentPage, totalPages || 1));

  // Хэрэв одоогийн хуудас аюулгүй хуудаснаас өөр байвал шинэчилнэ
  React.useEffect(() => {
    if (safeCurrentPage !== currentPage) {
      setCurrentPage(safeCurrentPage);
    }
  }, [safeCurrentPage, currentPage, setCurrentPage]);

  // Пагинацийн товчлуурууд тооцоолох
  const getPageItems = () => {
    // Хэрэв нийт хуудас 7 хүртэл байвал бүх хуудас харуулна
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Эхний ба сүүлийн хуудас үргэлж харуулна
    const items = [1];

    // Одоогийн хуудаснаас 2 хуудас өмнө ба дараа харуулахыг шийднэ
    const startPage = Math.max(2, safeCurrentPage - 2);
    const endPage = Math.min(totalPages - 1, safeCurrentPage + 2);

    // Эхний хуудасны дараа ... харуулах эсэх
    if (startPage > 2) {
      items.push(-1); // -1 нь хаалт (ellipsis) гэдгийг илэрхийлнэ
    } else if (startPage === 2) {
      items.push(2);
    }

    // Дунд хуудаснуудыг нэмэх
    for (
      let i = Math.max(startPage, 2);
      i <= Math.min(endPage, totalPages - 1);
      i++
    ) {
      items.push(i);
    }

    // Сүүлийн хуудасны өмнө ... харуулах эсэх
    if (endPage < totalPages - 1) {
      items.push(-2); // -2 нь хоёр дахь хаалт (ellipsis) гэдгийг илэрхийлнэ
    } else if (endPage === totalPages - 1) {
      items.push(totalPages - 1);
    }

    // Сүүлийн хуудсыг нэмэх (хэрэв нийт хуудас 1-ээс их байвал)
    if (totalPages > 1) {
      items.push(totalPages);
    }

    return items;
  };

  // Өмнөх хуудас руу шилжих
  const handlePrevious = (e: React.MouseEvent) => {
    e.preventDefault();
    if (safeCurrentPage > 1) {
      setCurrentPage(safeCurrentPage - 1);
    }
  };

  // Дараагийн хуудас руу шилжих
  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (safeCurrentPage < totalPages) {
      setCurrentPage(safeCurrentPage + 1);
    }
  };

  // Тодорхой хуудас руу шилжих
  const handlePageClick = (page: number, e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  // Хэрэв нийт хуудас 1 эсвэл 0 байвал пагинацийг харуулахгүй
  if (totalPages <= 1) {
    return null;
  }

  const pageItems = getPageItems();

  return (
    <Pagination className="mt-4">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={handlePrevious}
            className={
              safeCurrentPage === 1 ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>

        {pageItems.map((page, index) => {
          // Хэрэв хаалт байвал
          if (page < 0) {
            return (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          // Хуудасны товч
          return (
            <PaginationItem key={`page-${page}`}>
              <PaginationLink
                href="#"
                onClick={(e) => handlePageClick(page, e)}
                isActive={page === safeCurrentPage}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={handleNext}
            className={
              safeCurrentPage === totalPages
                ? "pointer-events-none opacity-50"
                : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
