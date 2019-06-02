import React from 'react';

const CustomerTable = props => {
  const { customerList, bindCustomer } = props;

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
                <button
                  type="button"
                  className="button is-info"
                  onClick={() => bindCustomer(item)}
                >
                  <i className="fas fa-pencil-alt" />
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default CustomerTable;
