import React from "react";
import { ChevronLeft, ChevronRight, ArrowUp, ArrowDown } from "react-feather";
import { getPaginationNumbers } from "../../utils/common";

export const SortIcon = ({ columnKey, currentSortKey, currentSortOrder }) => {
  if (currentSortKey !== columnKey) return null;
  
  return currentSortOrder === "asc" ? 
    <ArrowUp size={14} className="ms-1" /> : 
    <ArrowDown size={14} className="ms-1" />;
};

export const SortableColumnHeader = ({ 
  columnKey, 
  columnName, 
  currentSortKey, 
  currentSortOrder, 
  onSortChange 
}) => {
  return (
    <th 
      className="cursor-pointer" 
      onClick={() => onSortChange(columnKey)}
      style={{ cursor: "pointer" }}
    >
      {columnName}
      <span className="d-inline-flex align-items-center">
        <SortIcon 
          columnKey={columnKey} 
          currentSortKey={currentSortKey} 
          currentSortOrder={currentSortOrder} 
        />
      </span>
    </th>
  );
};

export const PaginationComponent = ({
  currentPage,
  totalPages,
  startItem,
  endItem,
  totalCount,
  perPage,
  onPageChange,
  onPerPageChange
}) => {
  const handlePerPageSelectChange = (e) => {
    onPerPageChange(e);
  };

  return (
    <div className="d-flex justify-content-between flex-wrap align-items-center px-3 pb-3 mt-3">
      <div className="d-flex align-items-center">
        <label className="me-1">Show</label>
        <select 
          className="form-select form-select-sm" 
          value={perPage}
          onChange={handlePerPageSelectChange}
          style={{ width: "60px" }}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
        <span className="ms-2">entries</span>
      </div>
      
      <div className="d-flex align-items-center">
        <span className="me-3">
          Showing {startItem} to {endItem} of {totalCount} entries
        </span>
        
        <nav aria-label="Pagination">
          <ul className="pagination mb-0">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </button>
            </li>
            
            {getPaginationNumbers(currentPage, totalPages).map((pageNum, idx) => (
              <li 
                key={`page-${idx}`}
                className={`page-item ${pageNum === currentPage ? 'active' : ''} ${pageNum === '...' ? 'disabled' : ''}`}
              >
                <button 
                  className="page-link"
                  onClick={() => pageNum !== '...' && onPageChange(pageNum)}
                >
                  {pageNum}
                </button>
              </li>
            ))}
            
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};