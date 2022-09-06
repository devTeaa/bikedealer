import React from 'react';
import numeral from 'numeral';

import Loading from '../Loading';

const PaymentBikeStockTable = props => {
  const {
    // Base
    isLoading,
    transactionDetail
  } = props;

  return (
    <div className="flex flex-as-column flex-g-1">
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
            </tr>
          </thead>
          <tbody>
            {transactionDetail.length > 0 ? (
              transactionDetail.map(item => (
                <tr key={item.bikeStockId}>
                  <td>{item.bikeStockPlateNumber}</td>
                  <td>{`(${item.bikeStockVendor}) ${item.bikeStockBrand}`}</td>
                  <td>{numeral(item.bikeStockSell).format('0,0')}</td>
                  <td>
                    {item.bikeStockSourceId === '1' ? (
                      <span className="tag is-warning">Seken</span>
                    ) : item.bikeStockSourceId === '2' ? (
                      <span className="tag is-success">Baru</span>
                    ) : item.bikeStockSourceId === '3' ? (
                      <span className="tag is-danger">Baru 2</span>
                    ) : (
                      <span className="tag is-dark">BPKP</span>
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
      )}
    </div>
  );
};

export default PaymentBikeStockTable;
