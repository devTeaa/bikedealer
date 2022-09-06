import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';

const OutstandingBikeStockSelectedTable = props => {
  const {
    // Base
    isLoading,
    outStandingStep,
    // ==========================================
    // State
    outstandingDetail,
    // ==========================================
    // Function
    handleRemove,
    handleChangeStockBikeOTR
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
            <th>OTR</th>
            {handleRemove ? <th>Action</th> : <React.Fragment />}
          </tr>
        </thead>
        <tbody>
          {outstandingDetail.map((item, index) => (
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
                {outStandingStep === 1 ? (
                  <input
                    className="input"
                    type="text"
                    value={
                      item.bikeStockOTR
                        ? numeral(item.bikeStockOTR).format('0,0')
                        : 0
                    }
                    placeholder="Nilai OTR"
                    onChange={e => handleChangeStockBikeOTR(e, index)}
                  />
                ) : (
                  <span>Rp{numeral(item.bikeStockOTR).format('0,0')}</span>
                )}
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
