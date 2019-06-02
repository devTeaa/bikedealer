import React from 'react';

const CustomerTable = props => {
  const { customerList, bindCustomer, handleDelete } = props;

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
