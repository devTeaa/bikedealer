import React, { Component } from 'react';
import moment from 'moment';
// import _ from 'lodash';

import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

import InvoiceOutstandingPrint from '../../components/Pdf/InvoiceOutstandingPrint';
import InvoiceOutstandingGadaiPrint from '../../components/Pdf/InvoiceOutstandingGadaiPrint';

class OutstandingInvoice extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: true,
      // ==========================================
      // =====================
      // State Customer
      outstandingCustomer: {},
      // =====================
      // StateBikeStock
      // =====================
      // State
      outstandingId: 0,
      // outstandingTransactionId: 0,
      outstandingDuration: 0,
      outstandingAngsuran: 0,
      outstandingDueDate: moment().format('D'),
      outstandingInitialPayment: 0,
      outstandingDetail: [],
      outstandingCreatedDate: 0,
      outstandingHasBpkp: null
    };
  }

  async componentDidMount() {
    try {
      const {
        match: {
          params: { id }
        }
      } = this.props;

      await this.populateOutstanding(id);

      if (id) {
        this.setState({ outstandingId: id });
      }
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 2000);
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

        const outstandingCustomer = {
          customerId: customer.id,
          customerIdentityNumber: customer.identity_number,
          customerName: customer.name,
          customerAddress: customer.address,
          customerPhone: customer.phone
        };

        const transactionData = transactions.map(item => ({
          outstandingId: item.id,
          outstandingInvoiceId: item.invoice_id,
          outstandingCustomer,
          outstandingDuration: item.duration,
          outstandingDueDate: item.due_day_date,
          outstandingAngsuran: item.angsuran,
          outstandingInitialPayment: item.initial_payment,
          outstandingDetail: item.transaction_detail.map(child => ({
            id: child.id,
            bikeStockId: child.stock.id,
            bikeStockNoRangka: child.stock.no_rangka,
            bikeStockNoMesin: child.stock.no_mesin,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockManufDate: child.stock.manuf_date,
            bikeStockBpkpId: child.stock.no_bpkp,
            bikeStockWarna: child.stock.warna,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description,
            bikeStockOTR: child.otr
          })),
          outstandingCreatedDate: item.created_date
        }))[0];

        this.setState({
          ...transactionData
        });

        setTimeout(() => {
          this.setState({
            outstandingHasBpkp: transactionData.outstandingDetail
              .map(item => item.bikeStockSourceId)
              .some(value => value === '2' || value === '3')
          });
        }, 2000);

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
      // State Customer
      outstandingCustomer,
      // ====================
      outstandingId,
      outstandingInvoiceId,
      outstandingDetail,
      outstandingDuration,
      outstandingAngsuran,
      outstandingDueDate,
      outstandingInitialPayment,
      outstandingCreatedDate,
      outstandingHasBpkp
    } = this.state;

    return (
      <React.Fragment>
        {!isLoading && outstandingHasBpkp === false ? (
          <InvoiceOutstandingPrint
            isLoading={isLoading}
            outstandingId={outstandingId}
            outstandingInvoiceId={outstandingInvoiceId}
            outstandingCustomer={outstandingCustomer}
            outstandingDuration={outstandingDuration}
            outstandingAngsuran={outstandingAngsuran}
            outstandingDueDate={outstandingDueDate}
            outstandingInitialPayment={outstandingInitialPayment}
            outstandingDetail={outstandingDetail}
            outstandingCreatedDate={outstandingCreatedDate}
          />
        ) : outstandingHasBpkp === true ? (
          <InvoiceOutstandingGadaiPrint
            isLoading={isLoading}
            outstandingId={outstandingId}
            outstandingCustomer={outstandingCustomer}
            outstandingDuration={outstandingDuration}
            outstandingAngsuran={outstandingAngsuran}
            outstandingDueDate={outstandingDueDate}
            outstandingInitialPayment={outstandingInitialPayment}
            outstandingDetail={outstandingDetail}
            outstandingCreatedDate={outstandingCreatedDate}
          />
        ) : (
          <React.Fragment />
        )}
      </React.Fragment>
    );
  }
}

export default OutstandingInvoice;
