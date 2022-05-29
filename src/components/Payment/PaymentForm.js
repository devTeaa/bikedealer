import React from 'react';
import numeral from 'numeral';
import moment from 'moment';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';
import OutstandingPdf from '../Report/OutstandingPdf';

const PaymentForm = props => {
  const {
    isLoading,
    paymentId,
    transactionCustomer: {
      customerName,
      customerPhone,
      customerIdentityNumber
    },
    transactionHeader: {
      transactionId,
      transactionDuration,
      transactionAngsuran,
      transactionDueDayDate
    },
    // ====================
    // State Payment
    transactionDiscount,
    transactionDurationPaid,
    transactionTambahHutang,
    completePaymentList,
    // ====================
    handleChange,
    handleSubmit
  } = props;

  const offsetDay = moment().format('DD') - transactionDueDayDate;

  let interestValue = 0;

  if (offsetDay > 5) {
    interestValue = ((1 * 0.5) / 100) * offsetDay * transactionAngsuran;
  }

  const transactionPaidValue =
    interestValue +
    transactionAngsuran * transactionDurationPaid -
    transactionDiscount -
    transactionTambahHutang;

  const totalTambahHutang = completePaymentList
    .map(item => item.listTambahHutang)
    .reduce((a, b) => a + b, 0);

  const totalAngsuran = transactionAngsuran * transactionDurationPaid;

  return (
    <div className="columns is-tablet">
      <form className="column" autoComplete="off">
        <HorizontalInput
          labelText="Nomor Transaksi"
          htmlForText="transactionId"
        >
          <input
            name="transactionId"
            className="input"
            type="text"
            disabled
            value={transactionId}
          />
        </HorizontalInput>

        <HorizontalInput
          labelText="Nomor KTP"
          htmlForText="customerIdentityNumber"
        >
          <input
            name="customerIdentityNumber"
            className="input"
            type="text"
            disabled
            value={customerIdentityNumber}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Nama" htmlForText="customerName">
          <input
            name="customerName"
            className="input"
            type="text"
            disabled
            value={customerName}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Nomor Telepon" htmlForText="customerPhone">
          <input
            name="customerPhone"
            className="input"
            type="text"
            disabled
            value={customerPhone}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Durasi" htmlForText="transactionDuration">
          <input
            name="transactionDuration"
            className="input"
            type="text"
            disabled
            value={transactionDuration}
          />
        </HorizontalInput>

        <HorizontalInput
          labelText="Jatuh Tempo"
          htmlForText="transactionDueDayDate"
        >
          <input
            name="transactionDueDayDate"
            className="input"
            type="text"
            disabled
            value={transactionDueDayDate}
          />
        </HorizontalInput>
      </form>

      <form className="column" autoComplete="off">
        <HorizontalInput
          labelText="Jumlah Tagihan"
          htmlForText="transactionDueDayDate"
        >
          <input
            name="transactionAngsuran"
            className="input"
            type="text"
            disabled
            value={`Rp${numeral(totalAngsuran).format('0,0')}`}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Bunga" htmlForText="interestValue">
          <input
            name="interestValue"
            className="input"
            type="text"
            disabled
            value={`Rp${numeral(interestValue).format('0,0')}`}
          />
        </HorizontalInput>

        <HorizontalInput
          labelText="Jumlah bulan"
          htmlForText="transactionDurationPaid"
        >
          <input
            name="transactionDurationPaid"
            className="input"
            type="text"
            value={transactionDurationPaid}
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Diskon" htmlForText="transactionDiscount">
          <input
            name="transactionDiscount"
            className="input"
            type="text"
            value={transactionDiscount}
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput
          labelText="Tambah hutang"
          htmlForText="transactionTambahHutang"
        >
          <input
            name="transactionTambahHutang"
            className="input"
            type="text"
            value={transactionTambahHutang}
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Hutang" htmlForText="totalTambahHutang">
          <input
            name="totalTambahHutang"
            className="input"
            type="text"
            disabled
            value={`Rp${numeral(totalTambahHutang).format('0,0')}`}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Total" htmlForText="transactionPaidValue">
          <input
            name="transactionPaidValue"
            className="input"
            type="text"
            disabled
            value={`Rp${numeral(transactionPaidValue).format('0,0')}`}
          />
        </HorizontalInput>

        <HorizontalButton
          isLoading={isLoading}
          stateId={paymentId}
          handleSubmit={e => handleSubmit(e, transactionPaidValue)}
        />
      </form>

      {/* <OutstandingPdf 
        totalWithTambahHutang={totalWithTambahHutang}
      /> */}
    </div>
  );
};

export default PaymentForm;
