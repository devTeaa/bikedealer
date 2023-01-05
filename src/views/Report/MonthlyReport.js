import React, { Component } from 'react';
import moment from 'moment';
// import _ from 'lodash';

import numeral from 'numeral';
import graphQLClient, { baseEndpoint } from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

class MonthlyReport extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: true,
      // State
      reportTransactionsList: []
    };

    this.generateExcelLink = this.generateExcelLink.bind(this);
  }

  generateExcelLink(monthTimestamp) {
    // https://minimalistdeveloper.site/bikedealer-server/report?startDate=2022-08-01T00:00:00.000Z&endDate=2022-12-31T16:59:59.999Z
    const startDate = '2022-08-01T00:00:00.000Z';
    const endDate = moment(monthTimestamp)
      .clone()
      .endOf('year')
      .toISOString();

    return `${baseEndpoint}/report?startDate=${startDate}&endDate=${endDate}`;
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

        // console.log(Array.from(new Set(reportsTransaction.map(item => parseInt(item.month)))).sort((a, b) => a - b).map(value => [
        //   moment(parseInt(value)),
        //   moment(parseInt(value)),
        // ]))

        const monthList = Array.from(
          new Set(reportsTransaction.map(item => parseInt(item.month)))
        ).sort((a, b) => a - b);
        const yearList = Array.from(
          new Set(
            reportsTransaction
              .map(item => parseInt(item.month))
              .sort((a, b) => a - b)
              .map(value => moment(value).format('YYYY'))
          )
        ).map(value => ({
          timestamp: [
            moment(value)
              .startOf('month')
              .valueOf(),
            moment(value)
              .clone()
              .endOf('year')
              .valueOf()
          ]
        }));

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
              timestamp: item.month,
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

        const reportByMonthly = monthList.map(value => ({
          timestamp: value,
          monthName: moment(parseInt(value), 0).format('MMM YYYY'),
          list: reportPaymentList.filter(
            item => parseInt(item.timestamp) === value
          )
        }));

        const reportByYearly = yearList
          .map(yearItem => ({
            timestamp: yearItem.timestamp[0],
            list: reportByMonthly.filter(
              monthItem =>
                yearItem.timestamp[0] <= monthItem.timestamp &&
                monthItem.timestamp <= yearItem.timestamp[1]
            )
          }))
          .map(yearItem => ({
            ...yearItem,
            listLength: yearItem.list
              .map(item => item.list.length)
              .reduce((a, b) => a + b)
          }));

        this.setState({
          reportPaymentList: reportByYearly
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
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reportPaymentList.map(row =>
                  row.list.map((item, itemIndex) => {
                    return item.list.map((childItem, childIndex) => (
                      <tr
                        key={childItem.monthName + childItem.sourceDescription}
                      >
                        <td>{childItem.monthName}</td>
                        <td>{childItem.sourceDescription}</td>
                        <td>Rp {childItem.transactionTotalAngsuran}</td>
                        <td>Rp {childItem.transactionTotalInitialPayment}</td>
                        <td>Rp {childItem.transactionTotalPayment}</td>
                        {itemIndex === 0 && childIndex === 0 && (
                          <td
                            rowSpan={row.listLength}
                            className="td-vertical-align-middle"
                          >
                            <div className="flex flex-1">
                              <a
                                className="button is-success"
                                href={this.generateExcelLink(item.timestamp)}
                                download
                              >
                                <i className="far fa-file-excel" />
                              </a>
                            </div>
                          </td>
                        )}
                      </tr>
                    ));
                  })
                )}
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
