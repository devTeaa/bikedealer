import React, { Component } from 'react';

import CustomerTable from '../../components/Customer/CustomerTable';
import CustomerForm from '../../components/Customer/CustomerForm';

class Customer extends Component {
  constructor() {
    super();

    this.state = {
      customerName: '',
      customerIdentityNumber: 0,
      customerAddress: '',
      customerPhone: ''
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    const {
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
            customerName={customerName}
            customerIdentityNumber={customerIdentityNumber}
            customerAddress={customerAddress}
            customerPhone={customerPhone}
            // ==========================================
            // Function
            handleChange={this.handleChange}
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
