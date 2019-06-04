import React, { Component } from 'react';

import CustomerTable from '../../components/Customer/CustomerTable';
import CustomerForm from '../../components/Customer/CustomerForm';

import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import LoginContext from '../../context/LoginContext';

class Customer extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      customerId: 0,
      customerName: '',
      customerIdentityNumber: '',
      customerAddress: '',
      customerPhone: '',
      customerList: [
        {
          customerId: 1,
          customerName: 'Steve',
          customerIdentityNumber: '98712312123',
          customerAddress: 'Jln U44',
          customerPhone: '08988899888'
        },
        {
          customerId: 2,
          customerName: 'Bob',
          customerIdentityNumber: '888888888',
          customerAddress: 'Jln Pemuda',
          customerPhone: '085766886600'
        },
        {
          customerId: 3,
          customerName: 'John',
          customerIdentityNumber: '98712312123',
          customerAddress: 'Jln Situ',
          customerPhone: '02112201203'
        }
      ]
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindCustomer = this.bindCustomer.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        customerId,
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
        id: customerId,
        name: customerName,
        identityNumber: customerIdentityNumber,
        address: customerAddress,
        phone: customerPhone
      };

      console.log(customerData);

      ShowSuccess(`Berhasil ${customerId ? 'update' : 'tambah'} customer`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  bindCustomer(data) {
    this.setState({ ...data });
  }

  handleClear() {
    this.setState({
      customerId: '',
      customerName: '',
      customerIdentityNumber: '',
      customerAddress: '',
      customerPhone: ''
    });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      ShowSuccess('Berhasil menghapus data');
      this.setState({ ...data });
    }
  }

  render() {
    const {
      isLoading,
      // ==========================================
      customerId,
      customerName,
      customerIdentityNumber,
      customerAddress,
      customerPhone,
      customerList
    } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <CustomerForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            customerId={customerId}
            customerName={customerName}
            customerIdentityNumber={customerIdentityNumber}
            customerAddress={customerAddress}
            customerPhone={customerPhone}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmit}
            handleClear={this.handleClear}
            handleDelete={this.handleDelete}
          />
        </div>
        <div className="column is-offset-1">
          <CustomerTable
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            customerList={customerList}
            // ==========================================
            // Function
            bindCustomer={this.bindCustomer}
            handleDelete={this.handleDelete}
          />
        </div>
      </div>
    );
  }
}

Customer.contextType = LoginContext;

export default Customer;
