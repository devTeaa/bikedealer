import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';
import { filterOutDifferenceTwoArrayBasedOn } from '../_prototype';

const OutstandingBikeStockTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    plateNumberSearch,
    bikeStockList,
    outstandingDetail,
    // ==========================================
    handleChange,
    handleAdd,
    handleSearchBikeStock
  } = props;

  if (isLoading) return <Loading />;

  return (
    <React.Fragment>
      <form onSubmit={handleSearchBikeStock}>
        <input
          className="input"
          name="plateNumberSearch"
          type="text"
          value={plateNumberSearch}
          placeholder="Cari berdasarkan nomor plat"
          onChange={handleChange}
        />
      </form>
      <table className="table table-with-action is-fullwidth">
        <thead>
          <tr>
            <th>Detail Motor</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bikeStockList.length > 0 ? (
            filterOutDifferenceTwoArrayBasedOn(
              bikeStockList,
              outstandingDetail,
              'bikeStockId'
            ).map(item => (
              <tr key={item.bikeStockId}>
                <td>
                  <p className="flex flex-g-1">
                    <strong>{item.bikeStockPlateNumber}</strong>
                    <span>
                      {item.bikeStockBrand} ({item.bikeStockVendor})
                    </span>
                  </p>

                  <p className="p-t-2 flex flex-g-1">
                    {item.bikeStockSourceId === '1' ? (
                      <span className="tag is-warning">Second</span>
                    ) : item.bikeStockSourceId === '2' ? (
                      <span className="tag is-success">Baru</span>
                    ) : (
                      <span className="tag is-dark">BPKB</span>
                    )}

                    <span>
                      <i className="fal fa-fa-money-bill-alt" />
                      Rp. {numeral(item.bikeStockSell).format('0,0')}
                    </span>
                  </p>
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
