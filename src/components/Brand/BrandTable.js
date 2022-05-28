import React from 'react';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const BrandTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    brandSearch,
    brandList,
    // ==========================================
    // Function
    bindBrand,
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
          name="brandSearch"
          className="input"
          type="text"
          placeholder="Cari brand"
          value={brandSearch}
          onChange={handleChange}
        />
      </form>

      <table className="table table-with-action is-fullwidth">
        <thead>
          <tr>
            <th>Nama Brand</th>
            <th>Vendor</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {brandList.length > 0 ? (
            brandList.map(item => (
              <tr key={item.brandId}>
                <td>{item.brandName}</td>
                <td>{item.brandVendor}</td>
                <td>
                  <div className="flex flex-g-1">
                    <button
                      type="button"
                      className="button is-info"
                      onClick={() => bindBrand(item)}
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
              <td colSpan="3">No Data</td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan="3">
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

export default BrandTable;
