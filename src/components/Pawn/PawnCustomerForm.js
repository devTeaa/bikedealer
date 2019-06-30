import React from 'react';
import HorizontalInput from '../Form/HorizontalForm';

const PawnCustomerForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    pawnCustomerIdentityNumber,
    pawnCustomer,
    // ==========================================
    // Functions
    handleChange,
    handleSearchCustomer
  } = props;

  const { customerName, customerAddress, customerPhone } = pawnCustomer;

  return (
    <form autoComplete="off" onSubmit={handleSearchCustomer}>
      <HorizontalInput
        labelText="Nomor KTP"
        htmlForText="pawnCustomerIdentityNumber"
      >
        <div className="flex flex-g-1">
          <input
            type="number"
            className="input"
            name="pawnCustomerIdentityNumber"
            disabled={isLoading}
            value={pawnCustomerIdentityNumber}
            onChange={handleChange}
          />

          <button className="button is-info" type="submit">
            <i className="fal fa-search" />
          </button>
        </div>
      </HorizontalInput>

      <HorizontalInput labelText="Nama" htmlForText="pawnCustomerName">
        <input
          type="text"
          className="input"
          name="pawnCustomerName"
          disabled
          readOnly
          value={customerName || ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Alamat" htmlForText="pawnCustomerAddress">
        <input
          type="text"
          className="input"
          name="pawnCustomerAddress"
          disabled
          readOnly
          value={customerAddress || ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No Telpon" htmlForText="pawnCustomerPhone">
        <input
          type="text"
          className="input"
          name="pawnCustomerPhone"
          disabled
          readOnly
          value={customerPhone || ''}
        />
      </HorizontalInput>
    </form>
  );
};

export default PawnCustomerForm;
