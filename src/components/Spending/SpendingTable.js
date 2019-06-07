import React from 'react';
import moment from 'moment';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const SpendingTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    spendingList,
    // ==========================================
    // Function
    bindSpending,
    handleDelete,
    handlePaging
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table table-with-action is-fullwidth">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Deskripsi</th>
          <th>Value</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {spendingList.length > 0 ? (
          spendingList.map(item => (
            <tr key={item.spendingId}>
              <td>{moment(item.spendingDate, 'x').format('DD MMM YYYY')}</td>
              <td>{item.spendingDescription}</td>
              <td>{numeral(item.spendingValue).format('0,0')}</td>
              <td>
                <div className="flex flex-g-1">
                  <button
                    type="button"
                    className="button is-info"
                    onClick={() => bindSpending(item)}
                  >
                    <i className="fal fa-pencil-alt" />
                  </button>

                  <button
                    type="button"
                    className="button is-danger"
                    onClick={() => handleDelete(item)}
                  >
                    <i className="fal fa-times" />
                  </button>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4">No Data</td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <th colSpan="4">
            <TableFootPaging
              totalCount={totalCount}
              pagingCount={pagingCount}
              pagingIndex={pagingIndex}
              handlePaging={handlePaging}
            />
          </th>
        </tr>
      </tfoot>
    </table>
  );
};

export default SpendingTable;
