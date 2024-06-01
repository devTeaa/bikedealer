import React from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';
import { getCookie } from '../_prototype';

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
    handleDelete,
    handleCancel
  } = props;

  if (isLoading) return <Loading />;

  const disableEditDelete = parseInt(getCookie('login-state'), 10) !== 1;

  return (
    <table className="table table-with-action is-hoverable">
      <thead>
        <tr>
          <th>ID</th>
          <th>Pelanggan</th>
          <th>Detail Outstanding</th>
          <th>Cicilan</th>
          <th>Jatuh Tempo</th>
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
              outstandingCustomerComment,
              outstandingAngsuran,
              outstandingDueDayDate,
              outstandingPaymentCount,
              outstandingDuration,
              outstandingInvoiceNumber,
              outstandingCreatedDate,
              outstandingStatus
            } = item;

            return (
              <tr
                key={outstandingId}
                className={outstandingCustomerComment && 'tr-bg-yellow-light'}
              >
                <td>
                  <div className="flex flex-as-column">
                    <span>{outstandingInvoiceNumber}</span>
                    <span>{outstandingCreatedDate}</span>
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column">
                    <span>{outstandingCustomerName}</span>
                    <em>{outstandingCustomerComment}</em>

                    <span>{outstandingCustomerPhone}</span>
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column flex-g-1">
                    {item.outstandingDetail.map(child => {
                      const {
                        bikeStockPlateNumber,
                        bikeStockBpkpId,
                        bikeStockWarna,
                        bikeStockNoRangka,
                        bikeStockNoMesin,
                        bikeStockVendor,
                        bikeStockBrand,
                        bikeStockSource,
                        bikeStockSourceId
                      } = child;

                      return (
                        <div
                          key={bikeStockPlateNumber}
                          className="flex flex-as-column"
                        >
                          <strong>{bikeStockPlateNumber}</strong>
                          <span>
                            {bikeStockBrand} ({bikeStockVendor}){' '}
                            {bikeStockWarna}
                          </span>
                          <div>
                            {bikeStockSourceId === '1' ? (
                              <span className="tag is-warning">
                                {bikeStockSource}
                              </span>
                            ) : bikeStockSourceId === '2' ? (
                              <span className="tag is-success">
                                {bikeStockSource}
                              </span>
                            ) : bikeStockSourceId === '3' ? (
                              <span className="tag is-danger">
                                {bikeStockSource}
                              </span>
                            ) : (
                              <span className="tag is-dark">
                                {bikeStockSource}
                              </span>
                            )}
                            {outstandingStatus === 'CANCELED' && (
                              <span className="tag is-info m-l-1">RETUR</span>
                            )}
                          </div>
                          <span>Rangka: {bikeStockNoRangka}</span>
                          <span>No Mesin: {bikeStockNoMesin}</span>
                          {(bikeStockSourceId === '2' ||
                            bikeStockSourceId === '3') && (
                            <span>No Bpkp: {bikeStockBpkpId}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column">
                    <span>Rp {numeral(outstandingAngsuran).format('0,0')}</span>
                    <span>
                      Lunas:{' '}
                      {`${outstandingPaymentCount} dari ${outstandingDuration} bulan`}
                    </span>
                    <span>
                      Total sisa: Rp{' '}
                      {numeral(
                        outstandingAngsuran *
                          (outstandingDuration - outstandingPaymentCount)
                      ).format('0,0')}
                    </span>
                  </div>
                </td>

                <td>{outstandingDueDayDate}</td>

                <td>
                  <div className="flex flex-g-1">
                    {!disableEditDelete && (
                      <Link
                        type="button"
                        className="button is-info"
                        to={`/outstandingform/${outstandingId}`}
                      >
                        <i className="fal fa-search" />
                      </Link>
                    )}
                    {outstandingStatus !== 'CANCELED' && (
                      <Link
                        type="button"
                        className="button is-success"
                        to={`/payment/${outstandingId}`}
                      >
                        <i className="fal fa-comment-dollar" />
                      </Link>
                    )}
                    {!disableEditDelete && (
                      <button
                        type="button"
                        className="button is-danger"
                        onClick={() => handleDelete(item)}
                      >
                        <i className="fal fa-times" />
                      </button>
                    )}
                    {!disableEditDelete && outstandingStatus !== 'CANCELED' && (
                      <button
                        type="button"
                        className="button is-link"
                        onClick={() => handleCancel(item)}
                      >
                        <i className="fal fa-undo" />
                      </button>
                    )}
                    <Link
                      type="button"
                      className="button is-black"
                      to={`/payloan/${outstandingId}`}
                    >
                        <i className="fal fa-file-invoice-dollar" />
                    </Link>
                    <Link
                      type="button"
                      className="button is-warning"
                      to={`/outstanding/print/${outstandingId}`}
                    >
                      <i className="fal fa-print" />
                    </Link>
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
