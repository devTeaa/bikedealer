import React from 'react';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

const CustomerForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    customerId,
    customerName,
    customerIdentityNumber,
    customerAddress,
    customerPhone,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Name" htmlForText="customerName">
        <input
          name="customerName"
          className="input"
          type="text"
          placeholder="Nama Pelanggan"
          disabled={isLoading}
          value={customerName}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No KTP" htmlForText="customerIdentityNumber">
        <input
          name="customerIdentityNumber"
          className="input"
          type="text"
          placeholder="No KTP"
          disabled={isLoading}
          value={customerIdentityNumber}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Alamat" htmlForText="customerAddress">
        <input
          name="customerAddress"
          className="input"
          type="text"
          placeholder="Alamat Pelanggan"
          disabled={isLoading}
          value={customerAddress}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="HP" htmlForText="customerPhone">
        <input
          name="customerPhone"
          className="input"
          type="text"
          placeholder="customerPhone"
          disabled={isLoading}
          value={customerPhone}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={customerId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default CustomerForm;
