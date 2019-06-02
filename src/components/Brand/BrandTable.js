import React from 'react';

const BrandTable = () => {
  const brandList = [
    {
      id: 1,
      name: 'Supra X'
    },
    {
      id: 2,
      name: 'Jupiter MX'
    }
  ];

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Nama Vendor</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {brandList.map(({ id, name }) => (
          <tr key={id}>
            <td>{name}</td>
            <td />
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BrandTable;
