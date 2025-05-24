import React from 'react';
import numeral from 'numeral';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';
import { formulaTransactionPaidValue } from '../../config';

const PayLoanForm = props => {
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
    transactionCreatedDate,
    transactionDetail,
    transactionPaymentDate,
    // ====================
    handleChange,
    handleSubmit
  } = props;

  const {
    interestValue,
    transactionPaidValue,
    totalTambahHutang,
    totalAngsuran
  } = formulaTransactionPaidValue({
    paymentId,
    transactionAngsuran,
    transactionDiscount: numeral(transactionDiscount).value(),
    transactionDueDayDate,
    transactionDurationPaid: numeral(transactionDurationPaid).value(),
    transactionTambahHutang: numeral(transactionTambahHutang).value(),
    completePaymentList,
    transactionCreatedDate,
    transactionDetail,
    transactionPaymentDate
  });

  if (isLoading) {
    return <React.Fragment />;
  }

  const totalListTambahHutang = completePaymentList.map((item) => item.listTambahHutang).reduce((a, b) => a + b)
  const totalListDiscount = completePaymentList.filter((item) => item.listDurationPaid === 0).map((item) => item.listDiscount).reduce((a, b) => a + b, 0)

  const previewSisaHutang = (numeral(totalListTambahHutang).value() - numeral(totalListDiscount).value()) + numeral(transactionTambahHutang).value() - numeral(transactionDiscount).value()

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
          labelText="Tambah hutang"
          htmlForText="transactionTambahHutang"
        >
          <input
            name="transactionTambahHutang"
            className="input"
            type="text"
            value={
              transactionTambahHutang
                ? numeral(transactionTambahHutang).format('0,0')
                : 0
            }
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Diskon" htmlForText="transactionDiscount">
          <input
            name="transactionDiscount"
            className="input"
            type="text"
            value={
              transactionDiscount
                ? numeral(transactionDiscount).format('0,0')
                : 0
            }
            onChange={handleChange}
          />
        </HorizontalInput>

        <HorizontalInput labelText="Hasil Sisa Hutang" htmlForText="transactionDiscount">
          <input
            name="transactionDiscount"
            className="input"
            type="text"
            readOnly
            disabled
            value={numeral(previewSisaHutang).format('0,0')}
          />
        </HorizontalInput>

        <HorizontalButton
          isLoading={isLoading}
          stateId={paymentId}
          handleSubmit={e => handleSubmit(e, transactionPaidValue)}
        />
      </form>
    </div>
  );
};

export default PayLoanForm;
