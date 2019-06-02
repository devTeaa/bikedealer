import React from 'react';

import Loading from '../Loading';

const VendorTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    vendorList,
    // ==========================================
    // Function
    bindVendor,
    handleDelete
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Nama Vendor</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {vendorList.map(item => (
          <tr key={item.vendorId}>
            <td>{item.vendorName}</td>
            <td>
              <div className="flex flex-g-1">
                <button
                  type="button"
                  className="button is-info"
                  onClick={() => bindVendor(item)}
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
        ))}
      </tbody>
    </table>
  );
};

export default VendorTable;
