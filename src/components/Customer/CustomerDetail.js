/* eslint-disable prefer-destructuring */
import React from 'react';
import HorizontalInput from '../Form/HorizontalForm';

const CustomerDetail = props => {
  const {
    selectedCustomer: {
      customerName,
      customerIdentityNumber,
      customerAddress,
      customerPhone
    }
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Name" htmlForText="customerName">
        <input
          name="customerName"
          className="input"
          type="text"
          placeholder="Nama Pelanggan"
          disabled
          readOnly
          value={customerName || ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No KTP" htmlForText="customerIdentityNumber">
        <input
          name="customerIdentityNumber"
          className="input"
          type="text"
          placeholder="No KTP"
          disabled
          readOnly
          value={customerIdentityNumber || ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Alamat" htmlForText="customerAddress">
        <input
          name="customerAddress"
          className="input"
          type="text"
          placeholder="Alamat Pelanggan"
          disabled
          readOnly
          value={customerAddress || ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="HP" htmlForText="customerPhone">
        <input
          name="customerPhone"
          className="input"
          type="text"
          placeholder="customerPhone"
          disabled
          readOnly
          value={customerPhone || ''}
        />
      </HorizontalInput>
    </form>
  );
};
export default CustomerDetail;
