import React from 'react';
import moment from 'moment';

const BikeStockTable = () => {
  const customerList = [
    {
      id: 1,
      description: '',
      value: 2000,
      createdDate: moment().format('DD/MM/YYYY')
    },
    {
      id: 2,
      description: '',
      value: 3000,
      createdDate: moment()
        .add(1, 'day')
        .format('DD/MM/YYYY')
    }
  ];

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Deskripsi</th>
          <th>Value</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {customerList.map(({ id, description, value, createdDate }) => (
          <tr key={id}>
            <td>{createdDate}</td>
            <td>{description}</td>
            <td>{value}</td>
            <td />
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BikeStockTable;
