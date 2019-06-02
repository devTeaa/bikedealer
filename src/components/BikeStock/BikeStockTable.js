import React from 'react';

import Loading from '../Loading';

const BikeStockTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    bikeStockList
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Nomor Plat</th>
          <th>Merk Motor</th>
          <th>Nilai Jual</th>
          <th>Sumber</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {bikeStockList.length > 0 ? (
          bikeStockList.map(item => (
            <tr key={item.bikeStockId}>
              <td>{item.bikeStockPlateNumber}</td>
              <td>{`(${item.bikeStockVendor}) ${item.bikeStockBrand}`}</td>
              <td>{item.bikeStockSell}</td>
              <td>
                {item.bikeStockSourceId === 1 ? (
                  <span className="tag is-warning">Second</span>
                ) : item.bikeStockSourceId === 2 ? (
                  <span className="tag is-success">Baru</span>
                ) : (
                  <span className="tag is-dark">BPKB</span>
                )}
              </td>
              <td />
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

export default BikeStockTable;
