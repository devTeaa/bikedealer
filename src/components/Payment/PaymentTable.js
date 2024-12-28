import React from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';
import { getCookie } from '../_prototype';

const PaymentTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingIndex,
    pagingCount,
    paymentList,
    handleDelete,
    handlePaging
  } = props;

  const disableEditDelete = parseInt(getCookie('login-state'), 10) !== 1;

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <table className="table is-fullwidth">
          <thead>
            <tr>
              <th>ID</th>
              <th>Pelanggan dan Detail</th>
              <th>Jatuh Tempo</th>
              <th>Yang di bayar</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paymentList.length > 0 ? (
              paymentList.map(item => (
                <tr
                  key={item.paymentId}
                  className={
                    (item.paymentCustomer.customerComment || (item.paymentDurationPaid === 0)) && 'tr-bg-yellow-light'
                  }
                >
                  <td>{item.paymentId}</td>
                  <td>
                    <div className="flex flex-as-column">
                      <span>{item.paymentCustomer.customerName}</span>
                      <em>{item.paymentCustomer.customerComment}</em>
                      <span>{item.paymentCustomer.customerPhone}</span>
                    </div>
                    <div className="flex flex-as-column flex-g-1">
                      {item.paymentDetail.map(child => {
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

                  <td>{item.paymentDueDayDate}</td>
                  <td>
                    <div className="flex flex-as-column">
                      <span>
                        Rp{numeral(item.paymentPaidValue).format('0,0')}
                      </span>
                      <span>
                        Angsuran: Rp
                        {numeral(item.paymentAngsuran).format('0,0')}
                      </span>
                      {item.paymentDiscount > 0 ? (
                        <span>
                          Diskon: Rp
                          {numeral(item.paymentDiscount).format('0,0')}
                        </span>
                      ) : (
                        <React.Fragment />
                      )}
                      {item.paymentTambahHutang > 0 ? (
                        <span>
                          Tambah Hutang: Rp
                          {numeral(item.paymentTambahHutang).format('0,0')}
                        </span>
                      ) : (
                        <React.Fragment />
                      )}
                      <span>{`(${item.paymentDurationPaid} bulan)`}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-g-1">
                      {!disableEditDelete && (
                        <React.Fragment>
                          <Link
                            type="button"
                            className="button is-info"
                            to={`/payment/${item.paymentTransactionId}/${
                              item.paymentId
                            }`}
                          >
                            <i className="fal fa-search" />
                          </Link>
                          <button
                            type="button"
                            className="button is-danger"
                            onClick={() => handleDelete(item)}
                          >
                            <i className="fal fa-times" />
                          </button>
                        </React.Fragment>
                      )}
                      <Link
                        type="button"
                        className="button is-warning"
                        to={`/${item.paymentDurationPaid === 0 ? 'payloan' : 'payment'}/print/${item.paymentTransactionId}/${
                          item.paymentId
                        }`}
                      >
                        <i className="fal fa-print" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No Data</td>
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
    </>
  );
};

export default PaymentTable;
