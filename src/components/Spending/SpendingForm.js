import React from 'react';
import numeral from 'numeral';

import BulmaCalendar from '../BulmaCalendar';
import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

const SpendingForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    spendingId,
    spendingDescription,
    spendingValue,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Tanggal" htmlForText="spendingDate">
        <BulmaCalendar
          stateName="spendingDate"
          handleChangeProps={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Keterangan" htmlForText="spendingDescription">
        {/* <input
          name="spendingDescription"
          className="input"
          type="text"
          placeholder="Deskripsi"
        /> */}

        <textarea
          name="spendingDescription"
          className="textarea"
          disabled={isLoading}
          value={spendingDescription}
          onChange={handleChange}
        ></textarea>
      </HorizontalInput>

      <HorizontalInput labelText="Nilai" htmlForText="spendingValue">
        <input
          name="spendingValue"
          className="input"
          disabled={isLoading}
          type="text"
          placeholder="Rupiah"
          value={spendingValue ? numeral(spendingValue).format('0,0') : ''}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={spendingId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default SpendingForm;
