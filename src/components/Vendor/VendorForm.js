import React from 'react';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

const VendorForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    vendorId,
    vendorName,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Nama Vendor" htmlForText="vendorName">
        <input
          name="vendorName"
          className={isLoading ? 'input is-loading' : 'input'}
          type="text"
          placeholder="Nama Vendor"
          value={vendorName}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={vendorId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default VendorForm;
