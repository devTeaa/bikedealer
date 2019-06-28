import React from 'react';
import HorizontalInput from '../Form/HorizontalForm';

const PaymentForm = props => {
  const {
    transactionCustomer: {
      customerName,
      customerPhone,
      customerIdentityNumber
    },
    transactionHeader: {
      transactionId
      // transactionValue,
      // transactionDuration,
      // transactionInterest,
      // transactionDueDayDate
    },
    transactionDueBill,
    handleChange
  } = props;

  return (
    <div className="columns">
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

      <form autoComplete="off">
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

        <HorizontalInput />

        <HorizontalInput
          labelText="Nilai Angsuran"
          htmlForText="transactionDueBill"
        >
          <input
            name="transactionDueBill"
            className="input"
            type="text"
            onChange={handleChange}
            value={transactionDueBill}
          />
        </HorizontalInput>
      </form>
    </div>
  );
};

export default PaymentForm;
