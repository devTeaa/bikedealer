import React from 'react';

import Loading from '../Loading';

const OutstandingBikeStockTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    bikeStockSearch,
    bikeStockList,
    // ==========================================
    handleChange
  } = props;

  if (isLoading) return <Loading />;

  return (
    <React.Fragment>
      <input
        className="input"
        name="bikeStockSearch"
        type="text"
        value={bikeStockSearch}
        placeholder="Cari berdasarkan nomor plat atau merek"
        onChange={handleChange}
      />
      <table className="table table-with-action is-fullwidth">
        <thead>
          <tr>
            <th>No Plat</th>
            <th>Brand Motor</th>
            <th>Jenis Stock</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bikeStockList.length > 0 ? (
            bikeStockList.map(item => (
              <tr>
                <td>{item.bikeStockPlateNumber}</td>
                <td>{`${item.bikeStockBrand} (${item.bikeStockVendor})`}</td>
                <td>
                  {item.bikeStockSourceId === 1 ? (
                    <span className="tag is-warning">Second</span>
                  ) : item.bikeStockSourceId === 2 ? (
                    <span className="tag is-success">Baru</span>
                  ) : (
                    <span className="tag is-dark">BPKB</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No Data</td>
            </tr>
          )}
        </tbody>
      </table>
    </React.Fragment>
  );
};

export default OutstandingBikeStockTable;
