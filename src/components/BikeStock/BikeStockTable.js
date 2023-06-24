import React from 'react';
import { Link } from 'react-router-dom';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const BikeStockTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    sourceList,
    bikeStockList,
    bikeStockSearch,
    bikeStockFilterSource,
    // ==========================================
    // Function
    handleChange,
    handleDelete,
    handlePaging,
    handleSearchBikeStock
  } = props;

  return (
    <div className="flex flex-as-column flex-g-1">
      <form onSubmit={handleSearchBikeStock} className="flex">
        <input
          className="input"
          name="bikeStockSearch"
          type="text"
          placeholder="Cari brand/vendor/nomor plat/no rangka/no mesin"
          value={bikeStockSearch}
          onChange={handleChange}
        />

        <span className="select m-l-1">
          <select
            name="bikeStockFilterSource"
            value={bikeStockFilterSource}
            onChange={handleChange}
          >
            <option value="">Jenis stock</option>
            {sourceList.map(item => (
              <option key={item.sourceId} value={item.sourceId}>
                {item.sourceName}
              </option>
            ))}
          </select>
        </span>

        <button className="button is-primary m-l-1" type="submit">Cari</button>
      </form>
      {isLoading ? (
        <Loading />
      ) : (
        <table className="table is-fullwidth">
          <thead>
            <tr>
              <th>Motor</th>
              <th>Detail</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bikeStockList.length > 0 ? (
              bikeStockList.map(item => (
                <tr key={item.bikeStockId}>
                  <td>
                    <div className="flex flex-as-column">
                      <strong>{item.bikeStockPlateNumber}</strong>
                      <span>{`(${item.bikeStockVendor}) ${
                        item.bikeStockBrand
                      }`}</span>
                      <span>{item.bikeStockManufDate}</span>
                      <span>{item.bikeStockWarna}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-as-column">
                      {item.bikeStockSourceId === '1' ? (
                        <span className="tag is-warning m-r-auto">
                          {item.bikeStockSource}
                        </span>
                      ) : item.bikeStockSourceId === '2' ? (
                        <span className="tag is-success m-r-auto">
                          {item.bikeStockSource}
                        </span>
                      ) : item.bikeStockSourceId === '3' ? (
                        <span className="tag is-danger m-r-auto">
                          {item.bikeStockSource}
                        </span>
                      ) : (
                        <span className="tag is-dark m-r-auto">
                          {item.bikeStockSource}
                        </span>
                      )}

                      <span>Rangka: {item.bikeStockNoRangka}</span>
                      <span>No Mesin: {item.bikeStockNoMesin}</span>
                      {item.bikeStockSourceId === '2' && (
                        <span>No Bpkp: {item.bikeStockBpkpId}</span>
                      )}
                    </div>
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
