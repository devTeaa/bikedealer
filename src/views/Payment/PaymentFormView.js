import React, { Component } from 'react';

import numeral from 'numeral';
import moment from 'moment';
import graphQLClient from '../../config';
import { ShowSuccess, ShowError } from '../../components/Message';
import { HandleError, ValidationError } from '../../components/Error';
import * as Regex from '../../components/Regex';

import PaymentForm from '../../components/Payment/PaymentForm';
import OutstandingBikeStockSelectedTable from '../../components/Outstanding/OutstandingBikeStockSelectedTable';
import CompletePaymentListTable from '../../components/Outstanding/CompletePaymentListTable';

class Payment extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: true,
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
      transactionPaymentInvoiceId: 0,
      transactionDiscount: 0,
      transactionTambahHutang: 0,
      transactionDurationPaid: 1,
      transactionPaymentDate: 0,
      transactionDetail: [],
      paymentId: 0,
      completePaymentList: [],
      transactionCreatedDate: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  async componentDidMount() {
    try {
      const {
        match: {
          params: { id, payId }
        }
      } = this.props;

      await this.populateOutstanding(id);

      if (payId) {
        await this.populatePayment(payId);
        this.setState({ paymentId: payId });
      }
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 500);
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
                  invoice_id,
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
                      no_rangka,
                      no_mesin,
                      manuf_date,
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
                  },
                  transaction_payment {
                    id,
                    created_date,
                    modified_date,
                    paid_value,
                    discount,
                    tambah_hutang,
                    duration_paid,
                  },
                  created_date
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

        const {
          match: {
            params: { payId }
          }
        } = this.props;

        const transactionCustomer = {
          customerName: customer.name,
          customerPhone: customer.phone,
          customerIdentityNumber: customer.identity_number
        };

        const transactionData = transactions.map(item => ({
          transactionCustomer,
          transactionHeader: {
            transactionId: item.id,
            transactionInvoiceId: item.invoice_id,
            transactionDuration: item.duration,
            transactionAngsuran: item.angsuran,
            transactionInitialPayment: item.initial_payment,
            transactionDueDayDate: item.due_day_date
          },
          transactionDetail: item.transaction_detail.map(child => ({
            id: child.id,
            bikeStockId: child.stock.id,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockNoRangka: child.stock.no_rangka,
            bikeStockNoMesin: child.stock.no_mesin,
            bikeStockManufDate: child.stock.manuf_date,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description,
            bikeStockOTR: child.otr
          })),
          completePaymentList: item.transaction_payment
            .map(child => ({
              listId: child.id,
              listInputDate: child.created_date,
              listPaidValue: child.paid_value,
              listDiscount: child.discount,
              listTambahHutang: child.tambah_hutang,
              listDurationPaid: child.duration_paid,
            }))
            .filter(child => child.listId !== payId)
            .map(child => ({
              ...child,
              originalInputDate: child.listInputDate,
              listInputDate: moment(parseInt(child.listInputDate, 10)).format(
                'D MMM YYYY'
              )
            })),
          transactionCreatedDate: item.created_date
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
          query TransactionPaymentsConnection($first: Int!, $offset: Int!, $filter: PaymentFilterInputType) {
            transactionPaymentsConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
              transactionPayments {
                id,
                payment_invoice_id,
                paid_value,
                discount,
                duration_paid,
                tambah_hutang,
                created_date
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

        const { completePaymentList } = this.state

        this.setState({
          transactionPaymentInvoiceId:
            transactionPayments[0].payment_invoice_id,
          transactionDiscount: transactionPayments[0].discount,
          transactionTambahHutang: transactionPayments[0].tambah_hutang,
          transactionDurationPaid: transactionPayments[0].duration_paid,
          transactionPaymentDate: transactionPayments[0].created_date,
          completePaymentList: completePaymentList.filter(item => {
            return Number(transactionPayments[0].created_date) > Number(item.originalInputDate)
          })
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
      if (Regex.ValidateNumberAllowZero(numeral(transactionDiscount).value()))
        errorList.push('Discount harus valid');

      if (Regex.ValidateNumber(numeral(transactionDurationPaid).value()))
        errorList.push('Durasi bayar harus valid');

      if (Regex.ValidateNumber(numeral(transactionPaidValue).value()))
        errorList.push('Total pembayaran harus valid');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        paymentId: parseInt(paymentId, 10),
        transactionId: parseInt(transactionHeader.transactionId, 10),
        transactionPaidValue: parseInt(transactionPaidValue, 10),
        transactionDiscount: numeral(transactionDiscount).value() || 0,
        transactionTambahHutang: numeral(transactionTambahHutang).value() || 0,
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
      transactionTambahHutang,
      completePaymentList,
      transactionCreatedDate,
      transactionPaymentDate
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
          completePaymentList={completePaymentList}
          transactionCreatedDate={transactionCreatedDate}
          transactionDetail={transactionDetail}
          transactionPaymentDate={transactionPaymentDate}
          handleChange={this.handleChange}
          handleSubmit={this.handleSubmit}
        />

        <div className="flex flex-g-1">
          <OutstandingBikeStockSelectedTable
            // Base
            // ==========================================
            isLoading={isLoading}
            outStandingStep={2}
            // ==========================================
            // State
            outstandingDetail={transactionDetail}
          />

          <CompletePaymentListTable
            // Base
            // ==========================================
            isLoading={isLoading}
            // ==========================================
            // State
            completePaymentList={completePaymentList}
          />
        </div>
      </div>
    );
  }
}

export default Payment;
