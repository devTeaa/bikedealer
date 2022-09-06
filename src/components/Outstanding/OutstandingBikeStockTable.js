import React from 'react';

import Loading from '../Loading';
import { filterOutDifferenceTwoArrayBasedOn } from '../_prototype';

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
    handleAdd,
    handleSearchBikeStock
  } = props;

  if (isLoading) return <Loading />;

  return (
    <React.Fragment>
      <form onSubmit={handleSearchBikeStock}>
        <input
          className="input"
          name="bikeStockSearch"
          type="text"
          value={bikeStockSearch}
          placeholder="Cari berdasarkan brand/vendor/nomor plat/no mesin/no rangka"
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
                  <div className="flex flex-as-column">
                    <strong>{item.bikeStockPlateNumber}</strong>
                    <p className="flex flex-g-1">
                      <span>
                        ({item.bikeStockVendor}) {item.bikeStockBrand}
                      </span>
                      {item.bikeStockSourceId === '1' ? (
                        <span className="tag is-warning">
                          {item.bikeStockSource}
                        </span>
                      ) : item.bikeStockSourceId === '2' ? (
                        <span className="tag is-success">
                          {item.bikeStockSource}
                        </span>
                      ) : item.bikeStockSourceId === '3' ? (
                        <span className="tag is-danger">
                          {item.bikeStockSource}
                        </span>
                      ) : (
                        <span className="tag is-dark">
                          {item.bikeStockSource}
                        </span>
                      )}
                    </p>
                    <span>Rangka: {item.bikeStockNoRangka}</span>
                    <span>No Mesin: {item.bikeStockNoMesin}</span>
                  </div>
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
