export const getPaginationNumbers = (currentPage, totalPages) => {
    let pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      
      if (currentPage <= 3) {
        end = Math.min(totalPages - 1, 4);
      }
      
      if (currentPage >= totalPages - 2) {
        start = Math.max(2, totalPages - 3);
      }
      
      if (start > 2) {
        pages.push('...');
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (end < totalPages - 1) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  };

  export const handleSortChange = (key, currentSortKey, currentSortOrder) => {
    if (currentSortKey === key) {
      return {
        sortKey: key,
        sortOrder: currentSortOrder === "asc" ? "desc" : "asc"
      };
    } else {
      return {
        sortKey: key,
        sortOrder: "asc"
      };
    }
  };

  export const calculatePaginationInfo = (page, perPage, totalCount) => {
    const totalPages = Math.ceil(totalCount / perPage) || 1;
    const startItem = totalCount === 0 ? 0 : ((page - 1) * perPage) + 1;
    const endItem = Math.min(page * perPage, totalCount);
    
    return {
      totalPages,
      startItem,
      endItem
    };
  };
  