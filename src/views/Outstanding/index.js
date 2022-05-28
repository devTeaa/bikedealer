import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { HandleError } from '../../components/Error';
// import * as Regex from '../../components/Regex';
import OutstandingTable from '../../components/Outstanding/OutstandingTable';
import { handlePaging } from '../../components/Table/TableFootPaging';
import HorizontalInput from '../../components/Form/HorizontalForm';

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
      transactionList: [],
      searchCustomerName: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handlePaging = this.handlePaging.bind(this);
    this.handleSearchCustomer = this.handleSearchCustomer.bind(this);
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
        const { pagingCount, searchCustomerName } = this.state;

        const query = `
          query TransactionsConnection($first: Int!, $offset: Int!, $filter: TransactionFilterInputType!) {
            transactionsConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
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
                  duration_paid
                }
              }
            }
          }
        `;

        const {
          transactionsConnection: { totalCount, transactions }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingCount * pagingIndex,
          filter: {
            customer_name: { ilike: `%${searchCustomerName}%` }
          }
        });

        const transactionList = transactions.map(item => ({
          outstandingId: item.id,
          outstandingDuration: item.duration,
          outstandingAngsuran: item.angsuran,
          outstandingDueDayDate: item.due_day_date,
          outstandingCustomerName: item.customer.name,
          outstandingCustomerPhone: item.customer.phone,
          outstandingDetail: item.transaction_detail.map(child => ({
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockNoRangka: child.stock.no_rangka,
            bikeStockNoMesin: child.stock.no_mesin,
            bikeStockManufDate: child.stock.manuf_date,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description
          })),
          outstandingPaymentCount: item.transaction_payment
            .map(child => child.duration_paid)
            .reduce((a, b) => a + b, 0)
        }));

        this.setState({ totalCount, transactionList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      this.setState({ isLoading: true });

      try {
        const query = `
         mutation DeleteTransaction($outstandingId: ID!) {
            deleteTransaction(id: $outstandingId) { id }
          }
        `;

        const { outstandingId } = data;

        await graphQLClient.request(query, {
          outstandingId
        });

        await this.populateOutstanding();

        ShowSuccess('Berhasil menghapus data');
        this.setState({ ...data });
      } catch (ex) {
        ShowError(HandleError(ex));
      }

      this.setState({ isLoading: false });
    }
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

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSearchCustomer(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      await this.populateOutstanding();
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
      transactionList,
      searchCustomerName
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/outstandingForm">
            Form Outstanding
          </Link>
        </div>

        <div className="flex">
          <HorizontalInput
            labelText="Cari nama"
            htmlForText="searchCustomerName"
          >
            <input
              name="searchCustomerName"
              className="input"
              type="text"
              value={searchCustomerName}
              onChange={this.handleChange}
            />
          </HorizontalInput>

          <HorizontalInput
            labelText="Cari nama"
            htmlForText="searchCustomerName"
          >
            <input
              name="searchCustomerName"
              className="input"
              type="text"
              value={searchCustomerName}
              onChange={this.handleChange}
            />
          </HorizontalInput>

          <button
            type="button"
            className="button is-success text-with-icon m-l-auto"
            onClick={this.handleSearchCustomer}
          >
            <i className="fal fa-search" />
            Cari
          </button>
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
          handleDelete={this.handleDelete}
          handlePaging={this.handlePaging}
        />
      </div>
    );
  }
}

export default Outstanding;
