"use client";

import clsx from "clsx";
import styles from "./style.module.css";

const DOTS = "...";

type PageItem = number | typeof DOTS;

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

function getPageItems(totalPages: number, currentPage: number): PageItem[] {
  if (totalPages <= 5) return range(1, totalPages);

  // На мобільних показуємо лише поточну сторінку, на десктопі ще й по 1 сусіду
  const isMobile = typeof window !== "undefined" && window.innerWidth < 480;
  const siblingCount = isMobile ? 0 : 1;
  const edgeItemCount = isMobile ? 3 : 4;

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);
  const hasLeftDots = leftSibling > 2;
  const hasRightDots = rightSibling < totalPages - 1;

  if (!hasLeftDots && hasRightDots) {
    return [...range(1, edgeItemCount), DOTS, totalPages];
  }
  if (hasLeftDots && !hasRightDots) {
    return [1, DOTS, ...range(totalPages - edgeItemCount + 1, totalPages)];
  }
  return [1, DOTS, ...range(leftSibling, rightSibling), DOTS, totalPages];
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  return (
    <nav className={styles.paginationWrapper}>
      {/* Стрілка вліво */}
      <button
        className={styles.arrowBtn}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ←
      </button>

      <div className={styles.pagesList}>
        {getPageItems(totalPages, currentPage).map((page, index) => (
          <button
            key={index}
            className={clsx(
              styles.pageBtn,
              page === currentPage && styles.active,
            )}
            onClick={() => page !== DOTS && onPageChange(page)}
            disabled={page === DOTS}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Стрілка вправо */}
      <button
        className={styles.arrowBtn}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        →
      </button>
    </nav>
  );
}
