import React from 'react';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';
import { getCookie } from '../_prototype';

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
    customerKK,
    customerComment,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  const disableEdit =
    parseInt(getCookie('login-state'), 10) !== 1 && customerId;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Name" htmlForText="customerName">
        <input
          name="customerName"
          className="input"
          type="text"
          placeholder="Nama Pelanggan"
          disabled={isLoading || disableEdit}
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
          disabled={isLoading || disableEdit}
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
          disabled={isLoading || disableEdit}
          value={customerAddress}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="HP" htmlForText="customerPhone">
        <input
          name="customerPhone"
          className="input"
          type="text"
          disabled={isLoading || disableEdit}
          value={customerPhone}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No KK" htmlForText="customerKK">
        <input
          name="customerKK"
          className="input"
          type="text"
          disabled={isLoading || disableEdit}
          value={customerKK}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Comment" htmlForText="customerComment">
        <input
          name="customerComment"
          className="input"
          type="text"
          disabled={isLoading || disableEdit}
          value={customerComment}
          onChange={handleChange}
        />
      </HorizontalInput>

      {!disableEdit && (
        <HorizontalButton
          isLoading={isLoading}
          stateId={customerId}
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        />
      )}
    </form>
  );
};

export default CustomerForm;
