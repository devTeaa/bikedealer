import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';
// import * as Regex from '../../components/Regex';
import OutstandingTable from '../../components/Outstanding/OutstandingTable';
import { handlePaging } from '../../components/Table/TableFootPaging';

class Outstanding extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      pagingIndex: 0,
      pagingCount: 5,
      totalCount: 0,
      // ==========================================
      // State
      transactionList: []
    };

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateOutstanding();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateOutstanding(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const { pagingCount } = this.state;

        const query = `
          query TransactionsConnection($first: Int!, $offset: Int!) {
            transactionsConnection(first: $first, offset: $offset, isActive: true) {
              totalCount,
              transactions {
                id,
                duration,
                angsuran,
                due_day_date,
                customer {
                  name,
                  phone
                },
                transaction_detail {
                  id,
                  stock {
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
          transactionsConnection: { totalCount, transactions }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingCount * pagingIndex
        });

        console.log(transactions);

        const transactionList = transactions.map(item => ({
          outstandingId: item.id,
          outstandingValue: item.value,
          outstandingDuration: item.duration,
          outstandingAngsuran: item.angsuran,
          outstandingDueDayDate: item.due_day_date,
          outstandingCustomerName: item.customer.name,
          outstandingCustomerPhone: item.customer.phone,
          outstandingDetail: item.transaction_detail.map(child => ({
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description
          }))
        }));

        this.setState({ totalCount, transactionList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handlePaging(command) {
    this.setState({ isLoading: true });

    try {
      const { pagingCount, totalCount } = this.state;
      let { pagingIndex } = this.state;

      pagingIndex = handlePaging(command, totalCount, pagingCount, pagingIndex);

      this.setState({
        pagingIndex
      });

      await this.populateOutstanding(pagingIndex);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      totalCount,
      pagingCount,
      pagingIndex,
      // ==========================================
      // State
      transactionList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/outstandingForm">
            Form Outstanding
          </Link>
        </div>

        <OutstandingTable
          // Base
          isLoading={isLoading}
          totalCount={totalCount}
          pagingCount={pagingCount}
          pagingIndex={pagingIndex}
          // ==========================================
          // State
          transactionList={transactionList}
          // ==========================================
          // Function
          handlePaging={this.handlePaging}
        />
      </div>
    );
  }
}

export default Outstanding;
