/* eslint-disable prefer-destructuring */
import React from 'react';
import numeral from 'numeral';

import HorizontalInput from '../Form/HorizontalForm';

const OutstandingDetail = props => {
  const {
    // State
    outstandingDuration,
    outstandingAngsuran,
    outstandingDueDate,
    outstandingInitialPayment,
    outstandingDetail,
    // ==========================================
    // Function
    handleChange
  } = props;

  const outstandingTotalOTR = outstandingDetail
    .map(item => numeral(item.bikeStockOTR).value())
    .reduce((a, b) => a + b);

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Total OTR" htmlForText="outstandingTotalOTR">
        <input
          name="outstandingTotalOTR"
          className="input"
          type="text"
          disabled
          readOnly
          value={`Rp${
            outstandingTotalOTR
              ? numeral(outstandingTotalOTR).format('0,0')
              : ''
          }`}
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
        labelText="Angsuran"
        htmlForText="outstandingAngsuran"
        withAddOn="per bulan"
      >
        <input
          name="outstandingAngsuran"
          className="input"
          type="text"
          value={
            outstandingAngsuran ? numeral(outstandingAngsuran).format('0,0') : 0
          }
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Uang muka"
        htmlForText="outstandingInitialPayment"
      >
        <input
          name="outstandingInitialPayment"
          className="input"
          type="text"
          value={
            outstandingInitialPayment
              ? numeral(outstandingInitialPayment).format('0,0')
              : 0
          }
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Jatuh Tempo" htmlForText="outstandingDueDate">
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
