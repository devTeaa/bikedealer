import React from 'react';
import { Link } from 'react-router-dom';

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
    // ==========================================
    // Function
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
                  <td>
                    {item.bikeStockSourceId === '1' ? (
                      <span className="tag is-warning">
                        {item.bikeStockSource}
                      </span>
                    ) : item.bikeStockSourceId === '2' ? (
                      <span className="tag is-success">
                        {item.bikeStockSource}
                      </span>
                    ) : (
                      <span className="tag is-dark">
                        {item.bikeStockSource}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="flex flex-g-1">
                      <Link
                        className="button is-info"
                        to={`/bikestock/${item.bikeStockId}`}
                      >
                        <i className="fal fa-pencil-alt" />
                      </Link>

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
