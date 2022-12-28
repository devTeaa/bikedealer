import React, { Component } from 'react';
import moment from 'moment';
// import _ from 'lodash';

import numeral from 'numeral';
import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

import InvoiceOutstandingPrint from '../../components/Pdf/InvoiceOutstandingPrint';
import InvoiceOutstandingGadaiPrint from '../../components/Pdf/InvoiceOutstandingGadaiPrint';

class MonthlyReport extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: true,
      // State
      reportTransactionsList: []
    };
  }

  async populateReports() {
    return new Promise(async (resolve, reject) => {
      try {
        const reportTransactionsQuery = `
          query ReportTransactionsConnection {
            reportTransactionsConnection {
              reports {
                month,
                source {
                  id,
                  description
                }
                total_transaction_angsuran,
                total_transaction_initial_payment
              }
            }
          }
        `;

        const reportPaymentsQuery = `
         query ReportPaymentsConnection {
            reportPaymentsConnection {
              reports {
                month,
                source {
                  id,
                  description
                },
                transaction {
                  angsuran,
                  initial_payment,
                  due_day_date,
                  duration,
                  transaction_payment {
                    paid_value,
                    created_date
                  }
                },
                total_payment_paid_value,
                total_payment_tambah_hutang,
                total_payment_discount
              }
            }
          }
          `;

        const {
          reportTransactionsConnection: { reports: reportsTransaction }
        } = await graphQLClient.request(reportTransactionsQuery);

        const {
          reportPaymentsConnection: { reports: reportsPayment }
        } = await graphQLClient.request(reportPaymentsQuery);

        const reportTransactionsList = reportsTransaction
          .map(item => ({
            ...item,
            monthName: moment(parseInt(item.month, 0)).format('MMM YYYY')
          }))
          .sort(
            (a, b) =>
              parseInt(a.month) - parseInt(b.month) ||
              parseInt(a.source.id) - parseInt(b.source.id)
          );

        const reportPaymentList = reportsPayment
          .sort(
            (a, b) =>
              parseInt(a.month) - parseInt(b.month) ||
              parseInt(a.source.id) - parseInt(b.source.id)
          )
          .map(item => {
            const transactionTotalAngsuran = item.transaction
              .map(childItem => childItem.angsuran * childItem.duration)
              .reduce((a, b) => a + b);
            const transactionTotalInitialPayment = item.transaction
              .map(childItem => childItem.initial_payment)
              .reduce((a, b) => a + b);
            const transactionTotalPayment = item.transaction
              .map(childItem =>
                childItem.transaction_payment.map(
                  ({ paid_value }) => paid_value
                )
              )
              .flat()
              .reduce((a, b) => a + b);

            return {
              monthName: moment(parseInt(item.month, 0)).format('MMM YYYY'),
              sourceDescription: item.source.description,
              transactionTotalAngsuran: numeral(
                transactionTotalAngsuran
              ).format('0,0'),
              transactionTotalInitialPayment: numeral(
                transactionTotalInitialPayment
              ).format('0,0'),
              transactionTotalPayment: numeral(transactionTotalPayment).format(
                '0,0'
              )
            };
          });

        this.setState({
          reportPaymentList
        });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateReports();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      // State
      reportTransactionsList,
      reportPaymentList
    } = this.state;

    return (
      <React.Fragment>
        {!isLoading ? (
          <>
            <table className="table is-hoverable full-width">
              <thead>
                <tr>
                  <th>Bulan</th>
                  <th>Jenis Transaksi</th>
                  <th>Total Angsuran</th>
                  <th>Total Uang muka</th>
                  <th>Total Pembayaran</th>
                </tr>
              </thead>
              <tbody>
                {reportPaymentList.map(item => (
                  <tr key={item.monthName + item.sourceDescription}>
                    <td>{item.monthName}</td>
                    <td>{item.sourceDescription}</td>
                    <td>Rp {item.transactionTotalAngsuran}</td>
                    <td>Rp {item.transactionTotalInitialPayment}</td>
                    <td>Rp {item.transactionTotalPayment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <React.Fragment />
        )}
      </React.Fragment>
    );
  }
}

export default MonthlyReport;
