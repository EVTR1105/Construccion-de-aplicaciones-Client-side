import { Pagination } from "antd";
import React from "react";
import "../CSS/paginationForm.css";

const PaginationForm: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  return (
    <Pagination
      align="center"
      current={currentPage}
      total={totalItems}
      pageSize={pageSize}
      onChange={onPageChange}
      showSizeChanger={false}
    />
  );
};

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default PaginationForm;
