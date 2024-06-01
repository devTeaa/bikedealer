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

  return (
    <React.Fragment>
      <table className="table is-fullwidth">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tanggal pembayaran</th>
            <th>Tambah Hutang</th>
          </tr>
        </thead>
        <tbody>
          {completePaymentList.map(item => (
            <tr key={item.listId}>
              <td>{item.listId}</td>
              <td>
                {item.listInputDate}
              </td>
              <td>Rp{numeral(item.listTambahHutang).format('0,0')}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={2} style={{ textAlign: 'center' }}>Total</td>
            <td>Rp{numeral(completePaymentList.map((item) => item.listTambahHutang).reduce((a, b) => a + b)).format('0,0')}</td>
          </tr>
        </tbody>
      </table>
    </React.Fragment>
  );
};

export default CompletePaymentListTable;
