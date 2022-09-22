/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';

const TableFootPaging = props => {
  const { pagingIndex, pagingCount, totalCount, handlePaging } = props;

  return (
    <nav
      className="pagination is-centered"
      role="navigation"
      aria-label="pagination"
    >
      <a
        className={pagingIndex === 0 ? 'hidden' : 'pagination-previous m-r-auto'}
        onClick={() => {
          handlePaging('prev');
        }}
      >
        Previous
      </a>

      <a
        className={
          (pagingIndex + 1) * pagingCount < totalCount
            ? 'pagination-next m-l-auto'
            : 'hidden'
        }
        onClick={() => {
          handlePaging('next');
        }}
      >
        Next
      </a>
    </nav>
  );
};

const handlePaging = (command, totalCount, pagingCount, pagingIndex) => {
  if (command === 'next' && (pagingIndex + 1) * pagingCount < totalCount) {
    // eslint-disable-next-line no-param-reassign
    pagingIndex += 1;
  }

  if (command === 'prev' && pagingIndex !== 0) {
    // eslint-disable-next-line no-param-reassign
    pagingIndex -= 1;
  }

  return pagingIndex;
};

export default TableFootPaging;
export { handlePaging };
