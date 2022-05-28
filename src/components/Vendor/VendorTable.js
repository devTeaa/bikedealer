import React from 'react';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const VendorTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    vendorSearch,
    vendorList,
    // ==========================================
    // Function
    bindVendor,
    handleChange,
    handleSearch,
    handleDelete,
    handlePaging
  } = props;

  if (isLoading) return <Loading />;

  return (
    <React.Fragment>
      <form onSubmit={e => handleSearch(e)}>
        <input
          name="vendorSearch"
          className="input"
          type="text"
          placeholder="Cari vendor"
          value={vendorSearch}
          onChange={handleChange}
        />
      </form>

      <table className="table table-with-action is-fullwidth">
        <thead>
          <tr>
            <th>Nama Vendor</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {vendorList.length > 0 ? (
            vendorList.map(item => (
              <tr key={item.vendorId}>
                <td>{item.vendorName}</td>
                <td>
                  <div className="flex flex-g-1">
                    <button
                      type="button"
                      className="button is-info"
                      onClick={() => bindVendor(item)}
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
              <td colSpan="2">No Data</td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan="2">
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
    </React.Fragment>
  );
};

export default VendorTable;
