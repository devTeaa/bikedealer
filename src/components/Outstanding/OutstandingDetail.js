/* eslint-disable prefer-destructuring */
import React from 'react';
import numeral from 'numeral';

import HorizontalInput from '../Form/HorizontalForm';

const OutstandingDetail = props => {
  const {
    // State
    outstandingValue,
    outstandingDuration,
    outstandingInterest,
    outstandingBillEveryMonth,
    outstandingDueDate,
    // ==========================================
    // Function
    handleChange
  } = props;

  // customer_id int
  // duration int
  // angsuran int
  // due_day_date int
  // initial_payment int

  return (
    <form autoComplete="off">
      <HorizontalInput
        labelText="Nilai Jual Total"
        htmlForText="outstandingValue"
      >
        <input
          name="outstandingValue"
          className="input"
          type="text"
          disabled
          readOnly
          value={
            outstandingValue ? numeral(outstandingValue).format('0,0') : ''
          }
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Masa Durasi"
        htmlForText="outstandingDuration"
        withAddOn="bulan"
      >
        <input
          name="outstandingDuration"
          className="input"
          type="text"
          value={outstandingDuration || ''}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Cicilan sebelum bunga"
        htmlForText="cleanOutstandingBillEveryMonth"
        withAddOn="per bulan"
      >
        <input
          className="input"
          type="text"
          disabled
          readOnly
          value={
            outstandingValue && outstandingDuration
              ? numeral(
                  numeral(outstandingValue).value() / outstandingDuration
                ).format('0,0')
              : ''
          }
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Bunga"
        htmlForText="outstandingInterest"
        withAddOn="per bulan"
      >
        <input
          name="outstandingInterest"
          className="input"
          type="text"
          value={
            outstandingInterest
              ? numeral(outstandingInterest).format('0,0')
              : ''
          }
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Pembayaran per bulan" htmlForText="">
        <input
          name="outstandingBillEveryMonth"
          className="input"
          type="text"
          value={
            outstandingBillEveryMonth
              ? numeral(outstandingBillEveryMonth).format('0,0')
              : ''
          }
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Tanggal Jatuh Tempo"
        htmlForText="outstandingDueDate"
      >
        <input
          name="outstandingDueDate"
          className="input"
          type="text"
          value={outstandingDueDate || ''}
          onChange={handleChange}
        />
      </HorizontalInput>
    </form>
  );
};
export default OutstandingDetail;
