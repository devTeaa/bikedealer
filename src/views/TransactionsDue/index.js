import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import moment from 'moment';
import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { HandleError } from '../../components/Error';
import { handlePaging } from '../../components/Table/TableFootPaging';
import Loading from '../../components/Loading';

class TransactionsDue extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      transactionsDueList: []
    };
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateBikeStock();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  getMonthDifference(date1, date2) {
    // Parse the input dates
    const d1 = new Date(date1);
    const d2 = new Date(date2);
  
    // Calculate the difference in years and months
    const yearDiff = d2.getFullYear() - d1.getFullYear();
    const monthDiff = d2.getMonth() - d1.getMonth();
  
    // Calculate the total difference in months
    const totalMonthsDiff = yearDiff * 12 + monthDiff;

    console.log(date1, date2)
  
    return totalMonthsDiff;
  }

  async populateBikeStock(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query TransactionDueConnection {
              transactionDueConnection {
                transactionDue {
                  id,
                  customer_id,
                  name,
                  duration,
                  due_day_date,
                  created_date,
                  payment_count,
                  payment_left,
                  next_pay_date,
                  predict_end_date,
                  source_id,
                  source_description
                },
              }
            }
          `;

        const {
          transactionDueConnection: { transactionDue }
        } = await graphQLClient.request(query);

        const transactionsDueList = transactionDue.map(item => ({
          id: item.id,
          customerId: item.customer_id,
          name: item.name,
          duration: item.duration,
          dueDayDate: item.due_day_date,
          createdDate: item.created_date,
          paymentCount: item.payment_count,
          paymentLeft: item.payment_left,
          nextPayDate: item.next_pay_date,
          predictEndDate: item.predict_end_date,
          sourceId: item.source_id,
          sourceDescription: item.source_description,
          lateInMonth: this.getMonthDifference(Number(item.next_pay_date), new Date())
        }));

        this.setState({ transactionsDueList });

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
      // ==========================================
      // State
      transactionsDueList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        {isLoading ? (
          <Loading />
        ) : (
          <table className="table is-fullwidth">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Durasi Angsuran</th>
                <th>Tgl Mulai</th>
                <th>Sisa Angsuran</th>
                <th>Tanggal Berakhir</th>
                <th>Tanggal pembayaran berikutnya</th>
                <th>Telat</th>
              </tr>
            </thead>
            <tbody>
              {transactionsDueList.length > 0 ? (
                transactionsDueList.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div>
                        <span>({item.customerId}) {item.name}</span><br/>
                        {item.sourceId === 1 ? (
                          <span className="tag is-warning">
                            {item.sourceDescription}
                          </span>
                        ) : item.sourceId === 2 ? (
                          <span className="tag is-success">
                            {item.sourceDescription}
                          </span>
                        ) : item.sourceId === 3 ? (
                          <span className="tag is-danger">
                            {item.sourceDescription}
                          </span>
                        ) : (
                          <span className="tag is-dark">
                            {item.sourceDescription}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>{item.duration}</td>
                    <td>
                      {moment(parseInt(item.createdDate)).format('D MMM YYYY')}
                    </td>
                    <td>{item.paymentLeft}</td>
                    <td>
                      {moment(parseInt(item.predictEndDate)).format(
                        'D MMM YYYY'
                      )}
                    </td>
                    <td>
                      {moment(Number(item.nextPayDate)).format('D MMM YYYY')}
                    </td>
                    <td>
                      {item.lateInMonth}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No Data</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    );
  }
}

export default TransactionsDue;
