import React from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const OutstandingTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    transactionList,
    // ==========================================
    // Function
    handlePaging,
    handleDelete
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table table-with-action is-hoverable">
      <thead>
        <tr>
          <th>No ID</th>
          <th>Pelanggan</th>
          <th>Detail Outstanding</th>
          <th>Cicilan</th>
          <th>Tanggal Jatuh Tempo</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {transactionList.length > 0 ? (
          transactionList.map(item => {
            const {
              outstandingId,
              outstandingCustomerName,
              outstandingCustomerPhone,
              outstandingAngsuran,
              outstandingDueDayDate,
              outstandingPaymentCount
            } = item;

            return (
              <tr key={outstandingId}>
                <td>{outstandingId}</td>

                <td>
                  <div className="flex flex-as-column">
                    <span>{outstandingCustomerName}</span>

                    <span>{outstandingCustomerPhone}</span>
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column flex-g-1">
                    {item.outstandingDetail.map(child => {
                      const {
                        bikeStockPlateNumber,
                        bikeStockVendor,
                        bikeStockBrand,
                        bikeStockSource,
                        bikeStockSourceId
                      } = child;

                      return (
                        <div
                          key={bikeStockPlateNumber}
                          className="flex flex-g-1"
                        >
                          <strong>{bikeStockPlateNumber}</strong>
                          <span>
                            {bikeStockBrand} ({bikeStockVendor})
                          </span>
                          {bikeStockSourceId === '1' ? (
                            <span className="tag is-warning">
                              {bikeStockSource}
                            </span>
                          ) : bikeStockSourceId === '2' ? (
                            <span className="tag is-success">
                              {bikeStockSource}
                            </span>
                          ) : (
                            <span className="tag is-dark">
                              {bikeStockSource}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column">
                    <span>Rp {numeral(outstandingAngsuran).format('0,0')}</span>
                    <span>Lunas: {`${outstandingPaymentCount} bulan`}</span>
                  </div>
                </td>

                <td>{outstandingDueDayDate}</td>

                <td>
                  <div className="flex flex-g-1">
                    <Link
                      type="button"
                      className="button is-info"
                      to={`/outstandingform/${outstandingId}`}
                    >
                      <i className="fal fa-search" />
                    </Link>
                    <Link
                      type="button"
                      className="button is-success"
                      to={`/payment/${outstandingId}`}
                    >
                      <i className="fal fa-comment-dollar" />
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
            );
          })
        ) : (
          <tr>
            <td colSpan="6">No Data</td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <th colSpan="6">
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
  );
};

export default OutstandingTable;
