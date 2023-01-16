import React from 'react';

import Loading from '../Loading';

const CustomerSearchTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    customerSearch,
    customerList,
    // Function
    handleChange,
    handleSelectCustomer,
    handleSearchCustomer
  } = props;

  return (
    <React.Fragment>
      <form onSubmit={handleSearchCustomer}>
        <input
          className="input"
          name="customerSearch"
          type="text"
          value={customerSearch}
          placeholder="Cari berdasarkan nama/ktp/alamat/no telpon"
          onChange={handleChange}
        />
      </form>

      {isLoading ? (
        <Loading />
      ) : (
        <table className="table table-with-action is-fullwidth">
          <thead>
            <tr>
              <th>KTP</th>
              <th>Nama Pelanggan</th>
              <th>Alamat</th>
              <th>No Telpon</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customerList.length > 0 ? (
              customerList.map(item => (
                <tr key={item.customerId}>
                  <td>{item.customerIdentityNumber}</td>
                  <td>
                    <div>
                      {item.customerName}
                      <br />
                      <em
                        style={{
                          color: '#DC0000'
                        }}
                      >
                        {item.customerComment}
                      </em>
                    </div>
                  </td>
                  <td>{item.customerAddress}</td>
                  <td>{item.customerPhone}</td>
                  <td>
                    <div className="flex flex-g-1">
                      <button
                        type="button"
                        className="button is-info"
                        onClick={() => handleSelectCustomer(item)}
                      >
                        <i className="fal fa-check" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Data</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </React.Fragment>
  );
};

export default CustomerSearchTable;
