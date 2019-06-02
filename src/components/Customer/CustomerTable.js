import React from 'react';

import Loading from '../Loading';

const CustomerTable = props => {
  const { isLoading, customerList, bindCustomer, handleDelete } = props;

  if (isLoading) {
    return <Loading />;
  }

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>No KTP</th>
          <th>Nama</th>
          <th>Alamat</th>
          <th>No Hp</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {customerList.map(item => {
          return (
            <tr key={item.customerId}>
              <td>{item.customerName}</td>
              <td>{item.customerIdentityNumber}</td>
              <td>{item.customerAddress}</td>
              <td>{item.customerPhone}</td>
              <td>
                <div className="flex flex-g-1">
                  <button
                    type="button"
                    className="button is-info"
                    onClick={() => bindCustomer(item)}
                  >
                    <i className="fas fa-pencil-alt" />
                  </button>

                  <button
                    type="button"
                    className="button is-danger"
                    onClick={() => handleDelete(item)}
                  >
                    <i className="fas fa-times" />
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default CustomerTable;
