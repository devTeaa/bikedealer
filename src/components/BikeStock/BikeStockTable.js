import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';
import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

const BikeStockTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    bikeStockList,
    bikeStockSearchPlateNumber,
    bikeStockSearchBuyFrom,
    bikeStockSearchBuyTo,
    bikeStockSearchSellFrom,
    bikeStockSearchSellTo,
    // ==========================================
    // Function
    bindBikeStock,
    handleChange,
    handleDelete,
    handlePaging,
    handleSearchBikeStock
  } = props;

  return (
    <div className="flex flex-as-column flex-g-1">
      <form onSubmit={handleSearchBikeStock}>
        <HorizontalInput labelText="Cari nomor plat">
          <input
            className="input"
            name="bikeStockSearchPlateNumber"
            type="text"
            value={bikeStockSearchPlateNumber}
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Harga Beli">
          <div className="flex flex-g-1 flex-align-center">
            <input
              className="input"
              name="bikeStockSearchBuyFrom"
              type="text"
              value={bikeStockSearchBuyFrom}
              onChange={handleChange}
            />

            <span>Hingga</span>

            <input
              className="input"
              name="bikeStockSearchBuyTo"
              type="text"
              value={bikeStockSearchBuyTo}
              onChange={handleChange}
            />
          </div>
        </HorizontalInput>

        <HorizontalInput labelText="Harga Jual">
          <div className="flex flex-g-1 flex-align-center">
            <input
              className="input"
              name="bikeStockSearchSellFrom"
              type="text"
              value={bikeStockSearchSellFrom}
              onChange={handleChange}
            />

            <span>Hingga</span>

            <input
              className="input"
              name="bikeStockSearchSellTo"
              type="text"
              value={bikeStockSearchSellTo}
              onChange={handleChange}
            />
          </div>
        </HorizontalInput>

        <HorizontalButton
          isLoading={isLoading}
          handleSubmit={handleSearchBikeStock}
        />
      </form>
      {isLoading ? (
        <Loading />
      ) : (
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
                  <td>{numeral(item.bikeStockSell).format('0,0')}</td>
                  <td>
                    {item.bikeStockSourceId === '1' ? (
                      <span className="tag is-warning">Seken</span>
                    ) : item.bikeStockSourceId === '2' ? (
                      <span className="tag is-success">Baru</span>
                    ) : (
                      <span className="tag is-dark">BPKB</span>
                    )}
                  </td>
                  <td>
                    <div className="flex flex-g-1">
                      <button
                        type="button"
                        className="button is-info"
                        onClick={() => bindBikeStock(item)}
                      >
                        <i className="fal fa-pencil-alt" />
                      </button>

                      <button
                        type="button"
                        className="button is-danger"
                        onClick={() => handleDelete(item)}
                      >
                        <i className="fal fa-times" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Data</td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="5">
                <TableFootPaging
                  totalCount={totalCount}
                  pagingCount={pagingCount}
                  pagingIndex={pagingIndex}
                  handlePaging={handlePaging}
                />
              </th>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
};

export default BikeStockTable;
