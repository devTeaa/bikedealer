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
      outStandingStep: 0,
      // ==========================================
      // =====================
      // State Customer
      customerSearch: '',
      customerList: [],
      outstandingCustomer: {},
      // =====================
      // StateBikeStock
      bikeStockSearch: '',
      bikeStockList: [],
      // =====================
      // State
      outstandingId: 0,
      // outstandingTransactionId: 0,
      outstandingDuration: 0,
      outstandingAngsuran: 0,
      outstandingDueDate: moment().format('D'),
      outstandingInitialPayment: 0,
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
              customerIdentityNumber: identity_number,
              customerComment: comment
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
           $filter: StockLogicalInputType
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

        const { bikeStockSearch } = this.state;

        const {
          stocksConnection: { stocks }
        } = await graphQLClient.request(bikeStockQuery, {
          first: 10,
          offset: 0,
          filter: {
            and: {
              brand_name: { ilike: `%${bikeStockSearch}%` },
              vendor_name: { ilike: `%${bikeStockSearch}%` },
              plate_number: { ilike: `%${bikeStockSearch}%` },
              no_rangka: { ilike: `%${bikeStockSearch}%` },
              no_mesin: { ilike: `%${bikeStockSearch}%` }
            }
          }
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockNoRangka: item.no_rangka,
          bikeStockNoMesin: item.no_mesin,
          bikeStockManufDate: item.manuf_date,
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
          outstandingDueDate: item.due_day_date,
          outstandingAngsuran: item.angsuran,
          outstandingInitialPayment: item.initial_payment,
          outstandingDetail: item.transaction_detail.map(child => ({
            id: child.id,
            bikeStockId: child.stock.id,
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description,
            bikeStockOTR: child.otr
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
      const { outstandingCustomer, outstandingDetail } = this.state;
      let { outStandingStep } = this.state;

      const errorList = [];

      if (outStandingStep === 0) {
        if (!outstandingCustomer) errorList.push('Harus pilih pelanggan');
      } else if (outStandingStep === 1) {
        if (outstandingDetail.length === 0)
          errorList.push('Harus memilih 1 motor');

        // console.log(_.uniq(outstandingDetail.map(x => x.bikeStockSourceId)));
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
        outstandingAngsuran,
        outstandingDueDate,
        outstandingInitialPayment,
        outstandingDetail
      } = this.state;

      const query = outstandingId
        ? `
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
            ) { id }
          }
        `
        : `
          mutation CreateTransaction(
              $outstandingCustomerId: ID!, 
              $outstandingDuration: Int!, 
              $outstandingAngsuran: Int!, 
              $outstandingDueDate: Int!, 
              $outstandingInitialPayment: Int!, 
              $outstandingDetail: [TransactionDetailInput!]
            ) {
            createTransaction(
              customerId: $outstandingCustomerId,
              duration: $outstandingDuration, 
              angsuran: $outstandingAngsuran, 
              dueDayDate: $outstandingDueDate,
              initialPayment: $outstandingInitialPayment, 
              transactionDetail: $outstandingDetail,
            ) { id }
          }
        `;

      const errorList = [];
      if (!outstandingCustomer) errorList.push('Pelanggan tidak boleh kosong');

      if (Regex.ValidateNumber(outstandingDuration))
        errorList.push('Durasi Outstanding tidak boleh kosong');

      if (Regex.ValidateNumber(numeral(outstandingAngsuran).value()))
        errorList.push('Angsuran tidak boleh kosong');

      if (Regex.ValidateNumber(outstandingDueDate))
        errorList.push('Jatuh tempo tidak boleh kosong');

      if (
        Regex.ValidateNumberAllowZero(
          numeral(outstandingInitialPayment).value()
        )
      )
        errorList.push('Uang muka harus valid');

      if (outstandingDetail.length === 0)
        errorList.push('Detail motor tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        outstandingId: parseInt(outstandingId, 10),
        outstandingCustomerId: parseInt(outstandingCustomer.customerId, 10),
        outstandingDuration: parseInt(outstandingDuration, 10),
        outstandingAngsuran: numeral(outstandingAngsuran).value(),
        outstandingDueDate: numeral(outstandingDueDate).value(),
        outstandingInitialPayment: numeral(outstandingInitialPayment).value(),
        outstandingDetail: outstandingDetail.map(item => ({
          transaction_id: parseInt(item.id, 10),
          stock_id: item.bikeStockId,
          otr: numeral(item.bikeStockOTR).value()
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
      // ====================
      // State Customer
      customerSearch,
      customerList,
      outstandingCustomer,
      // State BikeStock
      bikeStockSearch,
      bikeStockList,
      // ====================
      outstandingId,
      outstandingDetail,
      outstandingDuration,
      outstandingAngsuran,
      outstandingDueDate,
      outstandingInitialPayment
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
                bikeStockSearch={bikeStockSearch}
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
                  outstandingDuration={outstandingDuration}
                  outstandingAngsuran={outstandingAngsuran}
                  outstandingDueDate={outstandingDueDate}
                  outstandingInitialPayment={outstandingInitialPayment}
                  outstandingDetail={outstandingDetail}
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
