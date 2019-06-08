import React, { Component } from 'react';
import moment from 'moment';
import numeral from 'numeral';
// import _ from 'lodash';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError } from '../../components/Message';
import { HandleError, ValidationError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import OutstandingSteps from '../../components/Outstanding/OutstandingSteps';
import OutstandingCustomerTable from '../../components/Outstanding/OutstandingCustomerTable';
import OutstandingCustomerDetail from '../../components/Outstanding/OutstandingCustomerDetail';
import OutstandingBikeStockTable from '../../components/Outstanding/OutstandingBikeStockTable';
import OutstandingBikeStockSelectedTable from '../../components/Outstanding/OutstandingBikeStockSelectedTable';
import OutstandingDetail from '../../components/Outstanding/OutstandingDetail';

class Outstanding extends Component {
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
      // =====================
      // StateBikeStock
      bikeStockSearch: '',
      bikeStockList: [],
      // =====================
      // State
      // outstandingId: 0,
      // outstandingTransactionId: 0,
      outstandingCustomerId: 0,
      outstandingDuration: 0,
      outstandingValue: 0,
      outstandingInterest: 0,
      outstandingDueDate: moment().format('D'),
      outstandingDetail: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handlePrevStep = this.handlePrevStep.bind(this);
    this.handleNextStep = this.handleNextStep.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);

    // Customer
    this.handleSelectCustomer = this.handleSelectCustomer.bind(this);

    // Bike Stock
    this.handleSelectBikeStock = this.handleSelectBikeStock.bind(this);
    this.handleRemoveBikeStockDetail = this.handleRemoveBikeStockDetail.bind(
      this
    );
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateCustomer();
      await this.populateBikeStock();
    } catch (ex) {
      // ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateCustomer(customerFilter = '') {
    return new Promise(async (resolve, reject) => {
      try {
        const customerQuery = `
        query CustomersConnection($first: Int!, $offset: Int!) {
          customersConnection(first: $first, offset: $offset, isActive: true) {
            customers {
              customerId: id,
              customerName: name,
              customerAddress: address,
              customerIdentityNumber: identity_number
            }
          }
        }
      `;

        const {
          customersConnection: { customers: customerList }
        } = await graphQLClient.request(customerQuery, {
          first: 10,
          offset: 0
        });

        console.log(customerFilter);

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
         query StocksConnection($first: Int!, $offset: Int!) {
            stocksConnection(first: $first, offset: $offset, isActive: true) {
              stocks {
                id,
                plate_number,
                buy,
                sell,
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

        const {
          stocksConnection: { stocks }
        } = await graphQLClient.request(bikeStockQuery, {
          first: 10,
          offset: 0
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockBuy: item.buy,
          bikeStockSell: item.sell,
          bikeStockBrand: item.brand.name,
          bikeStockVendor: item.brand.vendor.name,
          bikeStockSourceId: item.source.id,
          bikeStockSource: item.source.description
        }));

        this.setState({ bikeStockList });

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
    this.setState({ outstandingCustomerId: data.customerId });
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

  // #endregion

  handleNextStep() {
    try {
      const { outstandingCustomerId, outstandingDetail } = this.state;
      let { outStandingStep } = this.state;

      const errorList = [];

      if (outStandingStep === 0) {
        if (!outstandingCustomerId) errorList.push('Harus pilih pelanggan');
      } else if (outStandingStep === 1) {
        if (outstandingDetail.length === 0)
          errorList.push('Harus memilih 1 motor');

        // console.log(_.uniq(outstandingDetail.map(x => x.bikeStockSourceId)));
      }

      if (errorList.length > 0) throw new ValidationError(errorList);

      if (outStandingStep === 1) {
        const outstandingValue = outstandingDetail
          .map(item => item.bikeStockSell)
          .reduce((acc, val) => acc + val);

        this.setState({ outstandingValue });
      }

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
        outstandingCustomerId,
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
              $outstandingDueDate: String!, 
              $outstandingDetail: [TransactionDetailInput!]
            ) {
            createTransaction(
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
              $outstandingDueDate: String!, 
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
      if (Regex.ValidateNumber(outstandingCustomerId))
        errorList.push('Pelanggan tidak boleh kosong');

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
        outstandingCustomerId: parseInt(outstandingCustomerId, 10),
        outstandingTransactionType: parseInt(outstandingCustomerId, 10),
        outstandingValue: numeral(outstandingValue).value(),
        outstandingDuration: parseInt(outstandingDuration, 10),
        outstandingInterest: numeral(outstandingInterest).value(),
        // outstandingDueDate: parseInt(outstandingDueDate, 10),
        outstandingDueDate,
        outstandingDetail: outstandingDetail.map(item => ({
          stock_id: item.bikeStockId
        }))
      });

      ShowSuccess(`Berhasil ${outstandingId} ? 'update' : 'tambah'} customer`);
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
      // State BikeStock
      bikeStockSearch,
      bikeStockList,
      // ====================
      outstandingCustomerId,
      outstandingDetail,
      outstandingValue,
      outstandingDuration,
      outstandingInterest,
      outstandingDueDate
    } = this.state;

    return (
      <React.Fragment>
        <OutstandingSteps
          isLoading={isLoading}
          stepActive={outStandingStep}
          handlePrevStep={this.handlePrevStep}
          handleNextStep={this.handleNextStep}
          handleSubmit={this.handleSubmit}
        />
        {outStandingStep === 0 ? (
          <div className="flex flex-as-column flex-g-2">
            <OutstandingCustomerDetail
              customerList={customerList}
              outstandingCustomerId={outstandingCustomerId}
            />
            <OutstandingCustomerTable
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
              />
            </div>

            <div className="column">
              <OutstandingBikeStockSelectedTable
                // Base
                isLoading={isLoading}
                // ==========================================
                // State
                outstandingDetail={outstandingDetail}
                // ==========================================
                // Function
                handleRemove={this.handleRemoveBikeStockDetail}
              />
            </div>
          </div>
        ) : (
          <React.Fragment>
            <div className="columns">
              <div className="column">
                <OutstandingCustomerDetail
                  customerList={customerList}
                  outstandingCustomerId={outstandingCustomerId}
                />
              </div>

              <div className="column">
                <OutstandingDetail
                  // State
                  outstandingValue={outstandingValue}
                  outstandingDuration={outstandingDuration}
                  outstandingInterest={outstandingInterest}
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

export default Outstanding;
