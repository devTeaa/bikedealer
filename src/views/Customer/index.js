import React, { Component } from 'react';

import CustomerTable from '../../components/Customer/CustomerTable';
import CustomerForm from '../../components/Customer/CustomerForm';

import { ShowSuccess, ShowError } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';

class Customer extends Component {
  constructor() {
    super();

    this.state = {
      isLoading: false,
      customerName: '',
      customerIdentityNumber: '',
      customerAddress: '',
      customerPhone: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        customerName,
        customerIdentityNumber,
        customerAddress,
        customerPhone
      } = this.state;

      const errorList = [];
      if (Regex.ValidateString(customerName))
        errorList.push('Nama tidak boleh kosong');

      if (Regex.ValidateNumber(customerIdentityNumber))
        errorList.push('No Identitas tidak boleh kosong');

      if (Regex.ValidateString(customerAddress))
        errorList.push('Alamat tidak boleh kosong');

      if (Regex.ValidateNumberAllowZero(customerPhone))
        errorList.push('No Handphone tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      const customerData = {
        name: customerName,
        identityNumber: customerIdentityNumber,
        address: customerAddress,
        phone: customerPhone
      };

      console.log(customerData);

      ShowSuccess('Berhasil tambah customer');
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      isLoading,
      customerName,
      customerIdentityNumber,
      customerAddress,
      customerPhone
    } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <CustomerForm
            // State
            isLoading={isLoading}
            customerName={customerName}
            customerIdentityNumber={customerIdentityNumber}
            customerAddress={customerAddress}
            customerPhone={customerPhone}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmit}
          />
        </div>
        <div className="column is-offset-1">
          <CustomerTable />
        </div>
      </div>
    );
  }
}

export default Customer;
