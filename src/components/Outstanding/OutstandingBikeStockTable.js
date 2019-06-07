import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';
import { filterOutDifferenceTwoArray } from '../_prototype';

const OutstandingBikeStockTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    bikeStockSearch,
    bikeStockList,
    outstandingDetail,
    // ==========================================
    handleChange,
    handleAdd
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
            <th>Harga Beli</th>
            <th>Harga Jual</th>
            <th>Jenis Stock</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bikeStockList.length > 0 ? (
            filterOutDifferenceTwoArray(bikeStockList, outstandingDetail).map(
              item => (
                <tr key={item.bikeStockId}>
                  <td>{item.bikeStockPlateNumber}</td>
                  <td>{`${item.bikeStockBrand} (${item.bikeStockVendor})`}</td>
                  <td>{numeral(item.bikeStockBuy).format('0,0')}</td>
                  <td>{numeral(item.bikeStockSell).format('0,0')}</td>
                  <td>
                    {item.bikeStockSourceId === '1' ? (
                      <span className="tag is-warning">Second</span>
                    ) : item.bikeStockSourceId === '2' ? (
                      <span className="tag is-success">Baru</span>
                    ) : (
                      <span className="tag is-dark">BPKB</span>
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="button is-info"
                      onClick={() => handleAdd(item)}
                    >
                      <i className="fal fa-check" />
                    </button>
                  </td>
                </tr>
              )
            )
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
