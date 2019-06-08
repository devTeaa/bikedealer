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
      {handleRemove ? (
        <h1 className="is-size-3 has-text-white">Motor yang dipilih</h1>
      ) : (
        <React.Fragment />
      )}

      <table
        className={
          handleRemove
            ? 'table m-t-1 table-with-action is-fullwidth'
            : 'table is-fullwidth'
        }
      >
        <thead>
          <tr>
            <th>Detail Motor</th>
            {handleRemove ? <th>Action</th> : <React.Fragment />}
          </tr>
        </thead>
        <tbody>
          {outstandingDetail.map(item => (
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
              {handleRemove ? (
                <td>
                  <button
                    type="button"
                    className="button is-danger"
                    onClick={() => handleRemove(item)}
                  >
                    <i className="fal fa-times" />
                  </button>
                </td>
              ) : (
                <React.Fragment />
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </React.Fragment>
  );
};

export default OutstandingBikeStockSelectedTable;
