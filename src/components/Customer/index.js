import React from 'react';

const CustomerTable = () => {
  const customerList = [
    {
      id: 1,
      identityNumber: '1234567890',
      name: 'Bob',
      address: 'Jalan KH Syahdan No 9',
      phone: '081235676123'
    }
  ];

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
        {customerList.map(({ id, identityNumber, name, address, phone }) => (
          <tr key={id}>
            <td>{identityNumber}</td>
            <td>{name}</td>
            <td>{address}</td>
            <td>{phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CustomerTable;
