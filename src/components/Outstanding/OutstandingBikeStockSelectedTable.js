import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';

const OutstandingBikeStockSelectedTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    outstandingDetail,
    // ==========================================
    // Function
    handleRemove
  } = props;

  if (isLoading) return <Loading />;

  if (outstandingDetail.length === 0) return <React.Fragment />;

  return (
    <React.Fragment>
      <h1 className="is-size-3">Motor yang dipilih</h1>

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
          {outstandingDetail.map(item => (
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
                  className="button is-danger"
                  onClick={() => handleRemove(item)}
                >
                  <i className="fal fa-times" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </React.Fragment>
  );
};

export default OutstandingBikeStockSelectedTable;
