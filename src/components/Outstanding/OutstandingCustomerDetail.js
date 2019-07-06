/* eslint-disable prefer-destructuring */
import React from 'react';
import HorizontalInput from '../Form/HorizontalForm';

const OutstandingCustomerDetail = props => {
  const { customerList, outstandingCustomerId } = props;

  console.log(outstandingCustomerId);
  console.log(customerList);

  let customerName = '';
  let customerIdentityNumber = '';
  let customerAddress = '';
  const customerPhone = '';

  if (outstandingCustomerId) {
    const customerData = customerList.filter(
      x => x.customerId === outstandingCustomerId
    )[0];

    customerName = customerData.customerName;
    customerIdentityNumber = customerData.customerIdentityNumber;
    customerAddress = customerData.customerAddress;
    // customerPhone = customerData.customerPhone;
  }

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
          value={outstandingCustomerId ? customerName : ''}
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
          value={outstandingCustomerId ? customerIdentityNumber : ''}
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
          value={outstandingCustomerId ? customerAddress : ''}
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
          value={outstandingCustomerId ? customerPhone : ''}
        />
      </HorizontalInput>
    </form>
  );
};
export default OutstandingCustomerDetail;
