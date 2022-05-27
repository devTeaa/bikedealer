import React from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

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

  return (
    <div className="flex flex-as-column flex-g-1">
      {isLoading ? (
        <Loading />
      ) : (
        <table className="table is-fullwidth">
          <thead>
            <tr>
              <th>No ID</th>
              <th>Pelanggan</th>
              <th>Detail Outstanding</th>
              <th>Cicilan</th>
              <th>Tanggal Jatuh Tempo</th>
              <th>Yang di bayar</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paymentList.length > 0 ? (
              paymentList.map(item => (
                <tr key={item.paymentId}>
                  <td>{item.paymentId}</td>
                  <td>
                    <div className="flex flex-as-column">
                      <span>{item.paymentCustomer.customerName}</span>

                      <span>{item.paymentCustomer.customerPhone}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-as-column flex-g-1">
                      {item.paymentDetail.map(child => {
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
                            className="flex flex-as-column"
                          >
                            <strong>{bikeStockPlateNumber}</strong>
                            <span>
                              {bikeStockBrand} ({bikeStockVendor})
                            </span>
                            {bikeStockSourceId === '1' ? (
                              <span className="tag is-warning m-r-auto">
                                {bikeStockSource}
                              </span>
                            ) : bikeStockSourceId === '2' ? (
                              <span className="tag is-success m-r-auto">
                                {bikeStockSource}
                              </span>
                            ) : (
                              <span className="tag is-dark m-r-auto">
                                {bikeStockSource}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </td>

                  <td>Rp {numeral(item.paymentAngsuran).format('0,0')}</td>
                  <td>{item.paymentDueDayDate}</td>
                  <td>
                    <div className="flex flex-as-column">
                      <span>
                        Rp{numeral(item.paymentPaidValue).format('0,0')}
                      </span>
                      {item.paymentDiscount > 0 ? (
                        <span>
                          Diskon: Rp
                          {numeral(item.paymentDiscount).format('0,0')}
                        </span>
                      ) : (
                        <React.Fragment />
                      )}
                      {item.tambahHutang > 0 ? (
                        <span>
                          Tambah Hutang: Rp
                          {numeral(item.tambahHutang).format('0,0')}
                        </span>
                      ) : (
                        <React.Fragment />
                      )}
                      <span>{`(${item.paymentDurationPaid} bulan)`}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-g-1">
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
              <th colSpan="7">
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

export default PaymentTable;
