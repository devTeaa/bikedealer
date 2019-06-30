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
    handleChange
  } = props;

  console.log(pawnCustomer);

  return (
    <form autoComplete="off">
      <HorizontalInput
        labelText="Nomor KTP"
        htmlForText="pawnCustomerIdentityNumber"
      >
        <div className="flex flex-g-1">
          <input
            type="text"
            className="input"
            name="pawnCustomerIdentityNumber"
            disabled={isLoading}
            value={pawnCustomerIdentityNumber}
            onChange={handleChange}
          />

          <button className="button is-info" type="button">
            <i className="fal fa-search" />
          </button>
        </div>
      </HorizontalInput>

      <HorizontalInput labelText="Nama" htmlForText="pawnCustomerName">
        <input type="text" className="input" name="pawnCustomerName" disabled />
      </HorizontalInput>

      <HorizontalInput labelText="Alamat" htmlForText="pawnCustomerAddress">
        <input
          type="text"
          className="input"
          name="pawnCustomerAddress"
          disabled
        />
      </HorizontalInput>

      <HorizontalInput labelText="No Telpon" htmlForText="pawnCustomerAddress">
        <input
          type="text"
          className="input"
          name="pawnCustomerAddress"
          disabled
        />
      </HorizontalInput>
    </form>
  );
};

export default PawnCustomerForm;
