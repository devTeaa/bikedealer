/* eslint-disable prefer-destructuring */
import React from 'react';
import HorizontalInput from '../Form/HorizontalForm';

const OutstandingDetail = props => {
  const { outstandingValue, outstandingDuration, handleChange } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Nilai Jual" htmlForText="outstandingValue">
        <input
          name="outstandingValue"
          className="input"
          type="text"
          value={outstandingValue}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Masa Durasi"
        htmlForText="outstandingDuration"
      >
        <input
          name="outstandingDuration"
          className="input"
          type="text"
          value={outstandingDuration}
          onChange={handleChange}
        />
      </HorizontalInput>
    </form>
  );
};
export default OutstandingDetail;
