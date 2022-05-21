import React, { Component } from 'react';
import moment from 'moment';
import numeral from 'numeral';
// import _ from 'lodash';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError } from '../../components/Message';
import { HandleError, ValidationError } from '../../components/Error';
import * as Regex from '../../components/Regex';

import CustomerDetail from '../../components/Customer/CustomerDetail';
import CustomerSearchTable from '../../components/Customer/CustomerSearchTable';
import OutstandingSteps from '../../components/Outstanding/OutstandingSteps';
import OutstandingBikeStockTable from '../../components/Outstanding/OutstandingBikeStockTable';
import OutstandingBikeStockSelectedTable from '../../components/Outstanding/OutstandingBikeStockSelectedTable';
import OutstandingDetail from '../../components/Outstanding/OutstandingDetail';

class OutstandingFormView extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      outStandingStep: 1,
      // ==========================================
      // =====================
      // State Customer
      customerSearch: '',
      customerList: [],
      outstandingCustomer: {},
      // =====================
      // StateBikeStock
      plateNumberSearch: '',
      bikeStockList: [],
      // =====================
      // State
      outstandingId: 0,
      // outstandingTransactionId: 0,
      outstandingDuration: 0,
      outstandingValue: 0,
      outstandingInterest: 0,
      outstandingBillEveryMonth: 0,
      outstandingDueDate: moment().format('D'),
      outstandingDetail: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handlePrevStep = this.handlePrevStep.bind(this);
    this.handleNextStep = this.handleNextStep.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);

    // Customer
    this.handleSelectCustomer = this.handleSelectCustomer.bind(this);
    this.handleSearchCustomer = this.handleSearchCustomer.bind(this);

    // Bike Stock
    this.handleSelectBikeStock = this.handleSelectBikeStock.bind(this);
    this.handleRemoveBikeStockDetail = this.handleRemoveBikeStockDetail.bind(
      this
    );
    this.handleSearchBikeStock = this.handleSearchBikeStock.bind(this);
    this.handleChangeStockBikeOTR = this.handleChangeStockBikeOTR.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      const {
        match: {
          params: { id }
        }
      } = this.props;

      await this.populateCustomer();
      await this.populateBikeStock();

      if (id) {
        await this.populateOutstanding(id);
        this.setState({ outstandingId: id, outStandingStep: 2 });
      }
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateCustomer() {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
        query CustomersConnection(
          $first: Int!, 
          $offset: Int!, 
          $filter: CustomerFilterInputType!
          ) {
          customersConnection(
            first: $first, 
            offset: $offset, 
            isActive: true, 
            filter: $filter
            ) {
            customers {
              customerId: id,
              customerName: name,
              customerAddress: address,
              customerPhone: phone,
              customerIdentityNumber: identity_number
            }
          }
        }
      `;

        const { customerSearch } = this.state;

        const {
          customersConnection: { customers: customerList }
        } = await graphQLClient.request(query, {
          first: 10,
          offset: 0,
          filter: {
            name: { ilike: `%${customerSearch}%` },
            address: { ilike: `%${customerSearch}%` },
            identity_number: { ilike: `%${customerSearch}%` },
            phone: { ilike: `%${customerSearch}%` }
          }
        });

        this.setState({ customerList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async populateBikeStock() {
    return new Promise(async (resolve, reject) => {
      try {
        const bikeStockQuery = `
         query StocksConnection(
           $first: Int!, 
           $offset: Int!,
           $filter: StockFilterInputType
           ) {
            stocksConnection(
              first: $first, 
              offset: $offset, 
              isActive: true,
              filter: $filter
              ) {
              stocks {
                id,
                no_mesin,
                no_rangka,
                plate_number,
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
            }
          }
        `;

        const { plateNumberSearch } = this.state;

        const {
          stocksConnection: { stocks }
        } = await graphQLClient.request(bikeStockQuery, {
          first: 10,
          offset: 0,
          filter: {
            plate_number: { ilike: `%${plateNumberSearch}%` }
          }
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockBrand: item.brand.name,
          bikeStockVendor: item.brand.vendor.name,
          bikeStockSourceId: item.source.id,
          bikeStockSource: item.source.description,
          bikeStockOTR: ''
        }));

        this.setState({ bikeStockList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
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
                  value,
                  duration,
                  interest,
                  due_day_date,
                  customer {
                    id,
                    name,
                    identity_number,
                    address,
                    phone
                  },
                  transaction_detail {
                    id,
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

        const outstandingCustomer = {
          customerId: customer.id,
          customerIdentityNumber: customer.identity_number,
          customerName: customer.name,
          customerAddress: customer.address,
          customerPhone: customer.phone
        };

        const transactionData = transactions.map(item => ({
          outstandingId: item.id,
          outstandingCustomer,
          outstandingDuration: item.duration,
          outstandingValue: item.value,
          outstandingInterest: item.interest,
          outstandingDueDate: item.due_day_date,
          outstandingBillEveryMonth: item.value / item.duration + item.interest,
          outstandingDetail: item.transaction_detail.map(child => ({
            id: child.id,
            bikeStockId: child.stock.id,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description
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

  async handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });

    if (e.target.name === 'outstandingDuration') {
      const { outstandingValue } = this.state;

      const outstandingInterest =
        ((outstandingValue / parseInt(e.target.value, 10)) * 30) / 100;

      const outstandingBillEveryMonth =
        outstandingValue / parseInt(e.target.value, 10) + outstandingInterest;

      this.setState({ outstandingInterest, outstandingBillEveryMonth });
    } else if (e.target.name === 'outstandingBillEveryMonth') {
      const { outstandingValue, outstandingDuration } = this.state;

      const outstandingInterest = Math.round(
        (outstandingValue / outstandingDuration -
          numeral(e.target.value).value()) *
          -1
      );

      this.setState({ outstandingInterest });
    } else if (e.target.name === 'outstandingInterest') {
      const { outstandingValue, outstandingDuration } = this.state;

      const outstandingBillEveryMonth = Math.round(
        outstandingValue / outstandingDuration + numeral(e.target.value).value()
      );

      this.setState({ outstandingBillEveryMonth });
    }
  }

  // #region 1. Select Customer

  handleSelectCustomer(data) {
    const { customerList } = this.state;

    this.setState({
      outstandingCustomer: customerList.filter(
        x => x.customerId === data.customerId
      )[0]
    });
  }

  async handleSearchCustomer(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      await this.populateCustomer();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  // #endregion

  // #region 2. Select Bike Stock

  handleSelectBikeStock(data) {
    const { outstandingDetail } = this.state;

    outstandingDetail.push(data);

    this.setState({ outstandingDetail });
  }

  handleRemoveBikeStockDetail(data) {
    const { outstandingDetail } = this.state;

    this.setState({
      outstandingDetail: outstandingDetail.filter(item => item !== data)
    });
  }

  async handleSearchBikeStock(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      await this.populateBikeStock();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  handleChangeStockBikeOTR(e, index) {
    const { outstandingDetail } = this.state;

    outstandingDetail[index].bikeStockOTR = e.target.value;

    this.setState({ outstandingDetail });
  }

  // #endregion

  handleNextStep() {
    try {
      const {
        outstandingCustomer,
        outstandingDuration,
        outstandingInterest,
        outstandingDetail
      } = this.state;
      let { outStandingStep } = this.state;

      const errorList = [];

      if (outStandingStep === 0) {
        if (!outstandingCustomer) errorList.push('Harus pilih pelanggan');
      } else if (outStandingStep === 1) {
        if (outstandingDetail.length === 0)
          errorList.push('Harus memilih 1 motor');

        // console.log(_.uniq(outstandingDetail.map(x => x.bikeStockSourceId)));
      }

      if (outStandingStep === 1) {
        const outstandingValue = outstandingDetail
          .map(item => item.bikeStockSell)
          .reduce((acc, val) => acc + val);

        if (outstandingDuration && outstandingInterest) {
          const outstandingBillEveryMonth =
            outstandingValue / outstandingDuration + outstandingInterest;

          this.setState({ outstandingBillEveryMonth });
        }

        this.setState({ outstandingValue });
      }

      if (errorList.length > 0) throw new ValidationError(errorList);
      outStandingStep += 1;

      this.setState({ outStandingStep });
    } catch (ex) {
      ShowError(HandleError(ex));
    }
  }

  handlePrevStep() {
    let { outStandingStep } = this.state;

    outStandingStep -= 1;

    this.setState({ outStandingStep });
  }

  async handleSubmit() {
    this.setState({ isLoading: true });

    try {
      const {
        outstandingId,
        // outstandingTransactionId,
        outstandingCustomer,
        outstandingDuration,
        outstandingValue,
        outstandingInterest,
        outstandingDueDate,
        outstandingDetail
      } = this.state;

      const query = outstandingId
        ? `
          mutation UpdateTransaction(
              $outstandingId: ID!, 
              $outstandingTransactionType: ID!, 
              $outstandingCustomerId: ID!, 
              $outstandingDuration: Int!, 
              $outstandingValue: Int!, 
              $outstandingInterest: Int!, 
              $outstandingDueDate: Int!, 
              $outstandingDetail: [TransactionDetailInput!]
            ) {
            updateTransaction(
              id: $outstandingId, 
              transactionTypeId: $outstandingTransactionType,
              customerId: $outstandingCustomerId, 
              value: $outstandingValue, 
              duration: $outstandingDuration, 
              interest: $outstandingInterest, 
              dueDayDate: $outstandingDueDate,
              transactionDetail: $outstandingDetail,
            ) { id }
          }
        `
        : `
          mutation CreateTransaction(
              $outstandingTransactionType: ID!, 
              $outstandingCustomerId: ID!, 
              $outstandingDuration: Int!, 
              $outstandingValue: Int!, 
              $outstandingInterest: Int!, 
              $outstandingDueDate: Int!, 
              $outstandingDetail: [TransactionDetailInput!]
            ) {
            createTransaction(
              transactionTypeId: $outstandingTransactionType,
              customerId: $outstandingCustomerId, 
              value: $outstandingValue, 
              duration: $outstandingDuration, 
              interest: $outstandingInterest, 
              dueDayDate: $outstandingDueDate,
              transactionDetail: $outstandingDetail,
            ) { id }
          }
        `;

      const errorList = [];
      if (!outstandingCustomer) errorList.push('Pelanggan tidak boleh kosong');

      if (Regex.ValidateNumber(outstandingDuration))
        errorList.push('Durasi Outstanding tidak boleh kosong');

      if (Regex.ValidateNumber(numeral(outstandingValue).value()))
        errorList.push('Nilai total jual tidak boleh kosong');

      if (Regex.ValidateNumber(numeral(outstandingInterest).value()))
        errorList.push('Bunga Outstanding tidak boleh kosong');

      if (Regex.ValidateNumber(outstandingDueDate))
        errorList.push('Tanggal jatuh tempo tidak boleh kosong');

      if (outstandingDetail.length === 0)
        errorList.push('Detail motor tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        outstandingId: parseInt(outstandingId, 10),
        outstandingCustomerId: parseInt(outstandingCustomer.customerId, 10),
        outstandingTransactionType: 1,
        outstandingValue: numeral(outstandingValue).value(),
        outstandingDuration: parseInt(outstandingDuration, 10),
        outstandingInterest: numeral(outstandingInterest).value(),
        outstandingDueDate: parseInt(outstandingDueDate, 10),
        outstandingDetail: outstandingDetail.map(item => ({
          transaction_id: parseInt(item.id, 10),
          stock_id: item.bikeStockId
        }))
      });

      ShowSuccess(
        `Berhasil ${outstandingId ? 'update' : 'tambah'} outstanding`
      );
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      outStandingStep,
      // ==========================================
      // ====================
      // State Customer
      customerSearch,
      customerList,
      outstandingCustomer,
      // State BikeStock
      plateNumberSearch,
      bikeStockList,
      // ====================
      outstandingId,
      outstandingDetail,
      outstandingValue,
      outstandingDuration,
      outstandingInterest,
      outstandingBillEveryMonth,
      outstandingDueDate
    } = this.state;

    return (
      <React.Fragment>
        <OutstandingSteps
          // Base
          isLoading={isLoading}
          stepActive={outStandingStep}
          // ==========================================
          // State
          outstandingId={outstandingId}
          // ==========================================
          // Function
          handlePrevStep={this.handlePrevStep}
          handleNextStep={this.handleNextStep}
          handleSubmit={this.handleSubmit}
        />
        {outStandingStep === 0 ? (
          <div className="flex flex-as-column flex-g-2">
            <CustomerDetail selectedCustomer={outstandingCustomer} />
            <CustomerSearchTable
              // Base
              isLoading={isLoading}
              // ==========================================
              // State
              customerSearch={customerSearch}
              customerList={customerList}
              // ==========================================
              // Function
              handleChange={this.handleChange}
              handleSelectCustomer={this.handleSelectCustomer}
              handleSearchCustomer={this.handleSearchCustomer}
            />
          </div>
        ) : outStandingStep === 1 ? (
          <div className="columns">
            <div className="column flex flex-as-column flex-g-2">
              <OutstandingBikeStockTable
                // Base
                isLoading={isLoading}
                // ==========================================
                // State
                plateNumberSearch={plateNumberSearch}
                bikeStockList={bikeStockList}
                outstandingDetail={outstandingDetail}
                // ==========================================
                // Function
                handleChange={this.handleChange}
                handleAdd={this.handleSelectBikeStock}
                handleSearchBikeStock={this.handleSearchBikeStock}
              />
            </div>

            <div className="column">
              <OutstandingBikeStockSelectedTable
                // Base
                isLoading={isLoading}
                outStandingStep={outStandingStep}
                // ==========================================
                // State
                outstandingDetail={outstandingDetail}
                // ==========================================
                // Function
                handleRemove={this.handleRemoveBikeStockDetail}
                handleChangeStockBikeOTR={this.handleChangeStockBikeOTR}
              />
            </div>
          </div>
        ) : (
          <React.Fragment>
            <div className="columns">
              <div className="column">
                <CustomerDetail selectedCustomer={outstandingCustomer} />
              </div>

              <div className="column">
                <OutstandingDetail
                  // State
                  outstandingValue={outstandingValue}
                  outstandingDuration={outstandingDuration}
                  outstandingInterest={outstandingInterest}
                  outstandingBillEveryMonth={outstandingBillEveryMonth}
                  outstandingDueDate={outstandingDueDate}
                  // ==========================================
                  // Function
                  handleChange={this.handleChange}
                />
              </div>
            </div>
            <OutstandingBikeStockSelectedTable
              // Base
              // ==========================================
              isLoading={isLoading}
              outStandingStep={outStandingStep}
              // ==========================================
              // State
              outstandingDetail={outstandingDetail}
            />
          </React.Fragment>
        )}
      </React.Fragment>
    );
  }
}

export default OutstandingFormView;
