import React from 'react';
import numeral from 'numeral';

import HorizontalInput from '../Form/HorizontalForm';

const PaymentForm = props => {
  const {
    transactionCustomer: {
      customerName,
      customerPhone,
      customerIdentityNumber
    },
    transactionHeader: {
      transactionId,
      // transactionValue,
      // transactionDuration,
      // transactionInterest,
      transactionDueDayDate
    },
    transactionDueBill,
    handleChange
  } = props;

  return (
    <div className="columns is-tablet">
      <form className="column" autoComplete="off">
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
      </form>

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
          labelText="Tanggal Jatuh Tempo"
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

        <HorizontalInput
          labelText="Nilai Angsuran"
          htmlForText="transactionDueBill"
        >
          <input
            name="transactionDueBill"
            className="input"
            type="text"
            onChange={handleChange}
            value={
              transactionDueBill
                ? numeral(transactionDueBill).format('0,0')
                : ''
            }
          />
        </HorizontalInput>
      </form>
    </div>
  );
};

export default PaymentForm;
