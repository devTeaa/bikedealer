import React from 'react';

const VendorTable = () => {
  const vendorList = [
    {
      id: 1,
      name: 'Yamaha'
    },
    {
      id: 2,
      name: 'Honda'
    }
  ];

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Nama Vendor</th>
        </tr>
      </thead>
      <tbody>
        {vendorList.map(({ id, name }) => (
          <tr key={id}>
            <td>{name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VendorTable;
