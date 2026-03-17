"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "../../../common/atoms";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";

interface PaginationExampleProps {
  totalCount: number;
  itemsPerPage?: number;
  pageRangeDisplayed?: number;
  className?: string;
  handlePageChange: (page: number) => void;
}

export const Paginator = ({
  totalCount,
  itemsPerPage = 6,
  pageRangeDisplayed = 3,
  handlePageChange,
  className,
}: PaginationExampleProps) => {
  const searchParams = useSearchParams();
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const pageSize = searchParams.get("pageSize") || 6;
  const skip = searchParams.get("skip") || 0;
  const currentPage = Math.floor(Number(skip) / Number(pageSize)) + 1;
  const locale: "ar" | "en" = useLocale() as "ar" | "en";
  const handleChange = (page: number) => {
    handlePageChange(page);
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];

    if (totalPages <= pageRangeDisplayed) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <PaginationItem key={i}>
            <PaginationLink
              className={`m-0 !border-none ${currentPage === i ? "!text-white" : ""}`}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleChange(i);
              }}
              isActive={currentPage === i}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
      }
    } else {
      const startPage = Math.max(
        1,
        currentPage - Math.floor(pageRangeDisplayed / 2),
      );
      const endPage = Math.min(totalPages, startPage + pageRangeDisplayed - 1);

      if (startPage > 1) {
        pageNumbers.push(
          <PaginationItem key={1}>
            <PaginationLink
              href="#"
              className={`m-0 !border-none`}
              onClick={(e) => {
                e.preventDefault();
                handleChange(1);
              }}
            >
              1
            </PaginationLink>
          </PaginationItem>,
        );
        if (startPage > 2) {
          pageNumbers.push(<PaginationEllipsis key="ellipsis-start" />);
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(
          <PaginationItem key={i}>
            <PaginationLink
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleChange(i);
              }}
              className={`m-0 !border-none ${currentPage === i ? "!text-white" : ""}`}
              isActive={currentPage === i}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pageNumbers.push(<PaginationEllipsis key="ellipsis-end" />);
        }
        pageNumbers.push(
          <PaginationItem key={totalPages}>
            <PaginationLink
              href="#"
              className={`m-0 !border-none`}
              onClick={(e) => {
                e.preventDefault();
                handleChange(totalPages);
              }}
            >
              {totalPages}
            </PaginationLink>
          </PaginationItem>,
        );
      }
    }

    return pageNumbers;
  };

  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem className="flex h-full justify-center items-center border-e border-gray-300 pe-2">
          <PaginationLink
            href="#"
            className="flex h-full items-center  focus:bg-transparent active:bg-primary active:text-white md:px-4"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage > 1) handleChange(currentPage - 1);
            }}
          >
            {locale === "ar" ? (
              <ChevronRight size={24} />
            ) : (
              <ChevronLeft size={24} />
            )}
          </PaginationLink>
        </PaginationItem>
        <div className="flex items-center gap-[6px] px-1 md:gap-4 md:px-4">
          {renderPageNumbers()}
        </div>
        <PaginationItem className="flex h-full items-center justify-center border-s border-gray-300 ps-2">
          <PaginationLink
            href="#"
            className="flex h-full items-center px-0 focus:bg-transparent active:bg-transparent md:px-4"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage < totalPages) handleChange(currentPage + 1);
            }}
          >
            {locale === "ar" ? (
              <ChevronLeft size={24} />
            ) : (
              <ChevronRight size={24} />
            )}
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
