
import React, { useState } from 'react';
import MusicCard from './MusicCard';

      const PaginationComp = ({Songs,itemsPerPage}) => {
      const [currentPage, setCurrentPage] = useState(1);

  // Calculate total number of pages
  const totalPages = Math.ceil(Songs.length / itemsPerPage);

  // Slice the Songs to show only the items for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = Songs.slice(startIndex, startIndex + itemsPerPage);

  console.log(currentItems, 'iiiiii')

  // Handler to go to the previous page
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Handler to go to the next page
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Handler to go to a specific page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };


  return (
    <div>
        <div>
      <MusicCard Songs={currentItems} />

      <div>
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Previous
        </button>
        {/* array .from is a mothod used to create array with certain no of element given with argumnet length =>{length.100}, and as of second args it takes a map or a function "_" with index, be a the no. of index mostlty used in pagination like goooooogle pages  */}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => handlePageChange(pageNumber)}
            disabled={currentPage === pageNumber}
          >
            {pageNumber}
          </button>
        ))}
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
      
    </div>
  )
}

export default PaginationComp



