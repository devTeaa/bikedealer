import React from 'react';
import numeral from 'numeral';

import moment from 'moment';
import Loading from '../Loading';

const CompletePaymentListTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    completePaymentList
  } = props;

  if (isLoading) return <Loading />;

  if (completePaymentList.length === 0) return <React.Fragment />;

  const totalListTambahHutang = completePaymentList.map((item) => item.listTambahHutang).reduce((a, b) => a + b)
  const totalListDiscount = completePaymentList.filter((item) => item.listDurationPaid === 0).map((item) => item.listDiscount).reduce((a, b) => a + b, 0)

  return (
    <React.Fragment>
      <table className="table is-fullwidth">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tanggal pembayaran</th>
            <th>Tambah Hutang</th>
            <th>Discount</th>
          </tr>
        </thead>
        <tbody>
          {completePaymentList.map(item => (
            <tr
              key={item.listId}
            >
              <td className={item.listDurationPaid === 0 && 'is-warning'}>{item.listId}</td>
              <td className={item.listDurationPaid === 0 && 'is-warning'}>
                {item.listInputDate}
              </td>
              <td className={item.listDurationPaid === 0 && 'is-warning'}>Rp{numeral(item.listTambahHutang).format('0,0')}</td>
              <td className={item.listDurationPaid === 0 && 'is-warning'}>Rp{numeral(item.listDiscount).format('0,0')}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={2} style={{ textAlign: 'center' }}>Total</td>
            <td colSpan={2}>Rp{numeral(totalListTambahHutang - totalListDiscount).format('0,0')}</td>
          </tr>
        </tbody>
      </table>
    </React.Fragment>
  );
};

export default CompletePaymentListTable;
