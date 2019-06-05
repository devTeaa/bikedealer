import React from 'react';

import Loading from '../Loading';

const OutstandingCustomerTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    customerList,
    // ==========================================
    // Function
    handleSelectCustomer
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table is-fullwidth">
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
              <td>{item.customerName}</td>
              <td>{item.customerAddress}</td>
              <td>No Hp Pending</td>
              <td>
                <div className="flex flex-g-1">
                  <button
                    type="button"
                    className="button is-info"
                    onClick={() => handleSelectCustomer(item)}
                  >
                    <i className="fas fa-check" />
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
  );
};

export default OutstandingCustomerTable;
