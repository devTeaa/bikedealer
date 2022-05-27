import React, { Component } from 'react';

import numeral from 'numeral';
import graphQLClient from '../../config';
import { ShowSuccess, ShowError } from '../../components/Message';
import { HandleError, ValidationError } from '../../components/Error';
import * as Regex from '../../components/Regex';

import PaymentForm from '../../components/Payment/PaymentForm';
import OutstandingBikeStockSelectedTable from '../../components/Outstanding/OutstandingBikeStockSelectedTable';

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
        transactionDuration: '',
        transactionAngsuran: '',
        transactionInitialPayment: '',
        transactionDueDayDate: ''
      },
      transactionDiscount: 0,
      transactionTambahHutang: 0,
      transactionDurationPaid: 1,
      transactionDetail: [],
      paymentId: 0
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      const {
        match: {
          params: { id }
        }
      } = this.props;

      await this.populateOutstanding(id);
      await this.populatePayment();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateOutstanding(outstandingId) {
    return new Promise(async (resolve, reject) => {
      try {
        const transactionQuery = `
         query TransactionsConnection(
           $first: Int!, 
           $offset: Int!, 
           $filter: TransactionFilterInputType
           ) {
            transactionsConnection(
              first: $first, 
              offset: $offset, 
              isActive: true,
              filter: $filter
              ) {
                transactions {
                  id,
                  duration,
                  angsuran,
                  due_day_date,
                  initial_payment,
                  customer {
                    id,
                    name,
                    identity_number,
                    address,
                    phone
                  },
                  transaction_detail {
                    id,
                    otr,
                    stock {
                      id,
                      plate_number,
                      brand {
                        name,
                        vendor {
                          name
                        }
                      },
                      source {
                        id,
                        description
                      }
                    }
                  }
                }
              }
            }
          `;

        const {
          transactionsConnection: { transactions }
        } = await graphQLClient.request(transactionQuery, {
          first: 1,
          offset: 0,
          filter: {
            id: { equal: outstandingId }
          }
        });

        const { customer } = transactions[0];

        const transactionCustomer = {
          customerName: customer.name,
          customerPhone: customer.phone,
          customerIdentityNumber: customer.identity_number
        };

        const transactionData = transactions.map(item => ({
          transactionCustomer,
          transactionHeader: {
            transactionId: item.id,
            transactionDuration: item.duration,
            transactionAngsuran: item.angsuran,
            transactionInitialPayment: item.initial_payment,
            transactionDueDayDate: item.due_day_date,
            transactionDurationPaid: item.duration_paid
          },
          transactionDetail: item.transaction_detail.map(child => ({
            id: child.id,
            bikeStockId: child.stock.id,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description,
            bikeStockOTR: child.otr
          }))
        }))[0];

        this.setState({
          ...transactionData
        });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async populatePayment(paymentId) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query TransactionPaymentsConnection($first: Int!, $offset: Int!) {
            transactionPaymentsConnection(first: $first, offset: $offset, isActive: true) {
              transactionPayments {
                id,
                paid_value,
                discount,
                duration_paid,
                tambah_hutang,
              }
            }
          }
        `;

        const {
          transactionPaymentsConnection: { transactionPayments }
        } = await graphQLClient.request(query, {
          first: 1,
          offset: 0,
          filter: {
            id: { equal: paymentId }
          }
        });

        this.setState({
          transactionDiscount: transactionPayments[0].discount,
          transactionTambahHutang: transactionPayments[0].tambah_hutang,
          transactionDurationPaid: transactionPayments[0].duration_paid
        });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSubmit(e, transactionPaidValue) {
    e.preventDefault();
    this.setState({ isLoading: true });

    try {
      const {
        paymentId,
        transactionHeader,
        transactionDiscount,
        transactionTambahHutang,
        transactionDurationPaid
      } = this.state;

      const query = paymentId
        ? `
        mutation UpdateTransactionPayment(
            $paymentId: ID!,
            $transactionId: ID!, 
            $transactionPaidValue: Int!, 
            $transactionDiscount: Int!, 
            $transactionTambahHutang: Int!, 
            $transactionDurationPaid: Int!, 
          ) {
          updateTransactionPayment(
            id: $paymentId,
            description: "",
            transactionId: $transactionId,
            paidValue: $transactionPaidValue, 
            discount: $transactionDiscount, 
            tambahHutang: $transactionTambahHutang,
            durationPaid: $transactionDurationPaid, 
          ) { id }
        }
      `
        : `
        mutation CreateTransactionPayment(
            $transactionId: ID!, 
            $transactionPaidValue: Int!, 
            $transactionDiscount: Int!, 
            $transactionTambahHutang: Int!, 
            $transactionDurationPaid: Int!, 
          ) {
          createTransactionPayment(
            transactionId: $transactionId,
            description: "",
            paidValue: $transactionPaidValue, 
            discount: $transactionDiscount, 
            tambahHutang: $transactionTambahHutang,
            durationPaid: $transactionDurationPaid, 
          ) { id }
        }
      `;

      const errorList = [];
      if (Regex.ValidateNumber(numeral(transactionDiscount).value()))
        errorList.push('Discount harus valid');

      if (Regex.ValidateNumber(numeral(transactionTambahHutang).value()))
        errorList.push('Tambah hutang harus valid');

      if (Regex.ValidateNumber(numeral(transactionDurationPaid).value()))
        errorList.push('Durasi bayar harus valid');

      if (Regex.ValidateNumber(numeral(transactionPaidValue).value()))
        errorList.push('Total pembayaran harus valid');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        paymentId: parseInt(paymentId, 10),
        transactionId: parseInt(transactionHeader.transactionId, 10),
        transactionPaidValue: parseInt(transactionPaidValue, 10),
        transactionDiscount: parseInt(transactionDiscount, 10),
        transactionTambahHutang: parseInt(transactionTambahHutang, 10),
        transactionDurationPaid: parseInt(transactionDurationPaid, 10)
      });

      ShowSuccess(`Berhasil ${paymentId ? 'update' : 'tambah'} payment`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      // ====================
      // State Detail
      paymentId,
      transactionCustomer,
      transactionHeader,
      transactionDetail,
      // ====================
      // State Payment
      transactionDiscount,
      transactionDurationPaid,
      transactionTambahHutang
    } = this.state;

    return (
      <div className="flex flex-as-column">
        <PaymentForm
          isLoading={isLoading}
          paymentId={paymentId}
          transactionCustomer={transactionCustomer}
          transactionHeader={transactionHeader}
          transactionDiscount={transactionDiscount}
          transactionDurationPaid={transactionDurationPaid}
          transactionTambahHutang={transactionTambahHutang}
          handleChange={this.handleChange}
          handleSubmit={this.handleSubmit}
        />

        <OutstandingBikeStockSelectedTable
          // Base
          // ==========================================
          isLoading={isLoading}
          outStandingStep={2}
          // ==========================================
          // State
          outstandingDetail={transactionDetail}
        />
      </div>
    );
  }
}

export default Payment;
