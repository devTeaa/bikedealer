import React, { Component } from 'react';
import moment from 'moment';
// import _ from 'lodash';

import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

import InvoicePaymentPrint from '../../components/Pdf/InvoicePaymentPrint';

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
      transactionDetail: [],
      paymentId: 0,
      completePaymentList: [],
      transactionCreatedDate: 0,
      transactionPaymentDate: 0
    };
  }

  async componentDidMount() {
    try {
      const {
        match: {
          params: { id, payId }
        }
      } = this.props;

      await this.populateOutstanding(id);
      await this.populatePayment(payId);

      this.setState({ paymentId: payId });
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
                      no_bpkp,
                      warna,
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
                    duration_paid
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
            bikeStockBpkpId: child.stock.no_bpkp,
            bikeStockWarna: child.stock.warna,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description,
            bikeStockOTR: child.otr
          })),
          completePaymentList: item.transaction_payment.map(child => ({
            listId: child.id,
            listInputDate: child.modified_date || child.created_date,
            listPaidValue: child.paid_value,
            listDiscount: child.discount,
            listTambahHutang: child.tambah_hutang,
            listDurationPaid: child.duration_paid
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

        // const { transactionHeader, completePaymentList } = this.state

        this.setState({
          transactionPaymentInvoiceId: transactionPayments[0].payment_invoice_id,
          transactionDiscount: transactionPayments[0].discount,
          transactionTambahHutang: transactionPayments[0].tambah_hutang,
          transactionDurationPaid: transactionPayments[0].duration_paid,
          transactionPaymentDate: transactionPayments[0].created_date
        });

        // const {
        //   angsuranKe
        // } = formulaTransactionPaidValue({
        //   paymentId: this.state.paymentId,
        //   transactionAngsuran: transactionHeader.transactionAngsuran,
        //   transactionDueDayDate: transactionHeader.transactionDueDayDate,
        //   transactionDiscount: transactionPayments[0].discount,
        //   transactionDurationPaid: transactionPayments[0].tambah_hutang,
        //   transactionTambahHutang: transactionPayments[0].duration_paid,
        //   completePaymentList: completePaymentList
        // })

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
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
      transactionPaymentInvoiceId,
      transactionDiscount,
      transactionDurationPaid,
      transactionTambahHutang,
      completePaymentList,
      transactionCreatedDate,
      transactionPaymentDate
    } = this.state;

    return (
      <React.Fragment>
        {!isLoading && (
          <InvoicePaymentPrint
            isLoading={isLoading}
            paymentId={paymentId}
            transactionCustomer={transactionCustomer}
            transactionHeader={transactionHeader}
            outstandingDetail={transactionDetail}
            transactionPaymentInvoiceId={transactionPaymentInvoiceId}
            transactionDiscount={transactionDiscount}
            transactionDurationPaid={transactionDurationPaid}
            transactionTambahHutang={transactionTambahHutang}
            completePaymentList={completePaymentList}
            transactionCreatedDate={transactionCreatedDate}
            transactionPaymentDate={transactionPaymentDate}
          />
        )}
      </React.Fragment>
    );
  }
}

export default Payment;
