import React from 'react';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';
import { getCookie } from '../_prototype';

const CustomerTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    customerSearch,
    customerList,
    // ==========================================
    // Functions
    bindCustomer,
    handleChange,
    handleDelete,
    handlePaging,
    handleSearch
  } = props;

  const disableDelete =
    parseInt(getCookie('login-state'), 10) !== 1 || !handleDelete;
  const disableEdit = !bindCustomer;

  return (
    <React.Fragment>
      <form onSubmit={e => handleSearch(e)}>
        <input
          name="customerSearch"
          className="input"
          type="text"
          placeholder="Cari berdasarkan no ktp, nama, no telpon"
          value={customerSearch}
          onChange={handleChange}
        />
      </form>

      {isLoading ? (
        <Loading />
      ) : (
        <div className="scrollable-table-div">
          <table className="table table-with-action is-fullwidth">
            <thead>
              <tr>
                <th>No KTP</th>
                <th>Nama</th>
                <th>Alamat</th>
                <th>No Hp</th>
                <th>KK</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {customerList.length > 0 ? (
                customerList.map(item => (
                  <tr key={item.customerId}>
                    <td>{item.customerIdentityNumber}</td>
                    <td>
                      <div className="flex flex-as-column">
                        <span>{item.customerName}</span>
                        {item.customerComment && (
                          <em
                            style={{
                              color: '#DC0000'
                            }}
                          >
                            {item.customerComment}
                          </em>
                        )}
                      </div>
                    </td>
                    <td>{item.customerAddress}</td>
                    <td>{item.customerPhone}</td>
                    <td>{item.customerKK}</td>
                    <td>
                      <div className="flex flex-g-1">
                        {!disableEdit && (
                          <button
                            type="button"
                            className="button is-info"
                            onClick={() => bindCustomer(item)}
                          >
                            <i className="fal fa-pencil-alt" />
                          </button>
                        )}

                        {!disableDelete && (
                          <button
                            type="button"
                            className="button is-danger"
                            onClick={() => handleDelete(item)}
                          >
                            <i className="fal fa-times" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No Data</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="6">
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
        </div>
      )}
    </React.Fragment>
  );
};

export default CustomerTable;
