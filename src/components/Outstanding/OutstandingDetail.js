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
    outstandingDueDate,
    // ==========================================
    // Function
    handleChange
  } = props;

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
          value={numeral(outstandingValue).format('0,0')}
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
          value={outstandingDuration}
          onChange={handleChange}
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
          value={numeral(outstandingInterest).format('0,0')}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Pembayaran per bulan" htmlForText="">
        <input
          className="input"
          type="text"
          disabled
          readOnly
          value={numeral(
            numeral(outstandingValue).value() / outstandingDuration +
              numeral(outstandingInterest).value()
          ).format('0,0')}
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
          value={outstandingDueDate}
          onChange={handleChange}
        />
      </HorizontalInput>
    </form>
  );
};
export default OutstandingDetail;
