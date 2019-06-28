import React, { Component } from 'react';
import PaymentForm from '../../components/Payment/PaymentForm';
import PaymentBikeStockTable from '../../components/Payment/PaymentBikeStockTable';

class Payment extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      // State
      transactionCustomer: {
        customerName: '',
        customerPhone: '',
        customerIdentityNumber: ''
      },
      transactionHeader: {
        transactionId: '',
        transactionValue: '',
        transactionDuration: '',
        transactionInterest: '',
        transactionDueDayDate: ''
      },
      transactionDueBill: '',
      transactionDetail: []
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    const {
      isLoading,
      transactionCustomer,
      transactionHeader,
      transactionDueBill,
      transactionDetail
    } = this.state;

    return (
      <div className="flex flex-as-column">
        <PaymentForm
          transactionCustomer={transactionCustomer}
          transactionHeader={transactionHeader}
          transactionDueBill={transactionDueBill}
          handleChange={this.handleChange}
        />

        <PaymentBikeStockTable
          isLoading={isLoading}
          transactionDetail={transactionDetail}
        />
      </div>
    );
  }
}

export default Payment;
