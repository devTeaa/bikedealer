import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import moment from 'moment';
import numeral from 'numeral';
import graphQLClient, { companyAbbr, prependNumbers } from '../../config';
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
      searchCustomer: '',
      searchBikeStock: '',
      totalTransactionValue: 0
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handlePaging = this.handlePaging.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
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
        const { pagingCount, searchCustomer } = this.state;

        const query = `
          query TransactionsConnection($first: Int!, $offset: Int!, $filter: TransactionFilterInputType!) {
            transactionsConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
              totalCount,
              transactions {
                id,
                invoice_id,
                duration,
                angsuran,
                initial_payment,
                due_day_date,
                created_date,
                status,
                customer {
                  id,
                  name,
                  phone,
                  comment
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
            customer_name: { ilike: `%${searchCustomer}%` },
            customer_phone: { ilike: `%${searchCustomer}%` }
          }
        });

        const transactionList = transactions.map(item => ({
          outstandingId: item.id,
          outstandingInvoiceId: item.invoice_id,
          outstandingDuration: item.duration,
          outstandingAngsuran: item.angsuran,
          outstandingInitialPayment: item.initial_payment,
          outstandingDueDayDate: item.due_day_date,
          outstandingCustomerId: item.customer.id,
          outstandingCustomerName: item.customer.name,
          outstandingCustomerPhone: item.customer.phone,
          outstandingCustomerComment: item.customer.comment,
          outstandingStatus: item.status,
          outstandingInvoiceNumber: `${prependNumbers(
            item.invoice_id
          )}/${companyAbbr}/${moment(parseInt(item.created_date, 10)).format(
            'MMM/YYYY'
          )}`,
          outstandingCreatedDate: `${moment(
            parseInt(item.created_date, 10)
          ).format('DD/MMM/YYYY')}`,
          outstandingDetail: item.transaction_detail.map(child => ({
            bikeStockOTR: child.otr,
            bikeStockId: child.stock.id,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockNoRangka: child.stock.no_rangka,
            bikeStockNoMesin: child.stock.no_mesin,
            bikeStockManufDate: child.stock.manuf_date,
            bikeStockBpkpId: child.stock.no_bpkp || '',
            bikeStockWarna: child.stock.warna || '',
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description
          })),
          outstandingPaymentCount: item.transaction_payment
            .map(child => child.duration_paid)
            .reduce((a, b) => a + b, 0)
        }));

        const totalQuery = `
          query TransactionsConnection($first: Int!, $offset: Int!) {
            transactionsConnection(first: $first, offset: $offset, isActive: true) {
              transactions {
                duration,
                status,
                angsuran,
                transaction_payment {
                  duration_paid
                }
              }
            }
          }
        `;

        const { transactionsConnection } = await graphQLClient.request(
          totalQuery,
          {
            first: 1000,
            offset: 0
          }
        );

        const totalTransactionValue = transactionsConnection.transactions
          .filter(item => item.status !== 'CANCELED')
          .map(item => {
            const totalPaid = item.transaction_payment
              .map(subItem => subItem.duration_paid)
              .reduce((a, b) => a + b, 0);
            return item.angsuran * (item.duration - totalPaid);
          })
          .reduce((a, b) => a + b);

        this.setState({ totalCount, transactionList, totalTransactionValue });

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

  async handleCancel(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin mengretur?');
    if (isConfirm) {
      this.setState({ isLoading: true });

      try {
        const query = `
          mutation UpdateTransaction(
            $outstandingId: ID!, 
            $outstandingCustomerId: ID!, 
            $outstandingDuration: Int!, 
            $outstandingAngsuran: Int!, 
            $outstandingDueDate: Int!, 
            $outstandingInitialPayment: Int!, 
            $outstandingDetail: [TransactionDetailInput!]
          ) {
            updateTransaction(
              id: $outstandingId, 
              customerId: $outstandingCustomerId,
              duration: $outstandingDuration, 
              angsuran: $outstandingAngsuran, 
              dueDayDate: $outstandingDueDate,
              initialPayment: $outstandingInitialPayment, 
              transactionDetail: $outstandingDetail,
              status: "CANCELED"
            ) { id }
          }
        `;

        await graphQLClient.request(query, {
          outstandingId: parseInt(data.outstandingId),
          outstandingCustomerId: parseInt(data.outstandingCustomerId),
          outstandingDuration: data.outstandingDuration,
          outstandingAngsuran: data.outstandingAngsuran,
          outstandingDueDate: data.outstandingDueDayDate,
          outstandingInitialPayment: data.outstandingInitialPayment,
          outstandingDetail: data.outstandingDetail.map(item => ({
            transaction_id: parseInt(data.outstandingId, 10),
            stock_id: parseInt(item.bikeStockId, 10),
            otr: numeral(item.bikeStockOTR).value()
          }))
        });

        await this.populateOutstanding();

        ShowSuccess('Berhasil mengretur data');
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

  async handleSearch(e) {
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
      searchCustomer,
      searchBikeStock,
      totalTransactionValue
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1 columns scrollable-table-div">
        <div className="flex">
          <Link className="button is-primary" to="/outstandingForm">
            Form Outstanding
          </Link>

          <span className="m-l-auto">
            Total piutang: Rp {numeral(totalTransactionValue).format('0,0')}
          </span>
        </div>

        <form onSubmit={e => this.handleSearch(e)} className="flex flex-g-1">
          <HorizontalInput
            labelText="Cari customer"
            htmlForText="searchCustomer"
          >
            <input
              name="searchCustomer"
              className="input"
              type="text"
              placeholder="Nama/No HP"
              value={searchCustomer}
              onChange={this.handleChange}
            />
          </HorizontalInput>

          <HorizontalInput
            labelText="Cari detail"
            htmlForText="searchCustomer"
            isFull
          >
            <input
              name="searchBikeStock"
              className="input"
              type="text"
              placeholder="Vendor/Brand/No Plat/No Rangka/No Mesin"
              value={searchBikeStock}
              onChange={this.handleChange}
            />
          </HorizontalInput>

          <button
            type="submit"
            className="button is-success text-with-icon m-l-auto"
            onClick={this.handleSearch}
          >
            <i className="fal fa-search" />
            Cari
          </button>
        </form>

        <div className="scrollable-table-div">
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
            handleCancel={this.handleCancel}
          />
        </div>
      </div>
    );
  }
}

export default Outstanding;
