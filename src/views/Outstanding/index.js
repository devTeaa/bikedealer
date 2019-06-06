import React, { Component } from 'react';

import graphQLClient from '../../config';
// import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
// import { ValidationError, HandleError } from '../../components/Error';
// import * as Regex from '../../components/Regex';
// import { handlePaging } from '../../components/Table/TableFootPaging';
import OutstandingSteps from '../../components/Outstanding/OutstandingSteps';
import OutstandingCustomerTable from '../../components/Outstanding/OutstandingCustomerTable';
import OutstandingCustomerDetail from '../../components/Outstanding/OutstandingCustomerDetail';
import OutstandingBikeStockTable from '../../components/Outstanding/OutstandingBikeStockTable';

class Outstanding extends Component {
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
      // =====================
      // StateBikeStock
      bikeStockSearch: '',
      bikeStockList: []
      // =====================
      // State
      // outstandingId: 0,
      // outstandingTransactionId: 0,
      // outstandingCustomerId: 0,
      // outstandingDuration: 0,
      // outstandingValue: 0,
      // outstandingInterest: 0,
      // outstandingDueDate: '',
      // outstandingDetailStockId: 0,
      // outstandingDetail: [],
      // bikeStockList: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handlePrevStep = this.handlePrevStep.bind(this);
    this.handleNextStep = this.handleNextStep.bind(this);

    // Customer
    this.handleSelectCustomer = this.handleSelectCustomer.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateCustomer();
    } catch (ex) {
      // ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateCustomer() {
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
        // const bikeStockQuery = `
        //  query StocksConnection($first: Int!, $offset: Int!) {
        //     stocksConnection(first: $first, offset: $offset, isActive: true) {
        //       stocks {
        //         id,
        //         brand {
        //           name,
        //           vendor {
        //             name
        //           }
        //         }
        //       }
        //     }
        //   }
        // `;

        // const {
        //   stocksConnection: { stocks }
        // } = await graphQLClient.request(bikeStockQuery, {
        //   first: 10,
        //   offset: 0
        // });

        // console.log(stocks);

        this.setStatet({ bikeStockList: [] });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  // #region 1. Select Customer

  handleSelectCustomer(data) {
    this.setState({ outstandingCustomerId: data.customerId });
  }

  // #endregion

  handleNextStep() {
    let { outStandingStep } = this.state;

    outStandingStep += 1;

    this.setState({ outStandingStep });
  }

  handlePrevStep() {
    let { outStandingStep } = this.state;

    outStandingStep -= 1;

    this.setState({ outStandingStep });
  }

  async handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      // const {
      //   outstandingId,
      //   outstandingTransactionId,
      //   outstandingCustomerId,
      //   outstandingDuration,
      //   outstandingValue,
      //   outstandingInterest,
      //   outstandingDueDate,
      //   outstandingDetailStockId
      // } = this.state;
      // const query = customerId
      //   ? `
      //     mutation UpdateCustomer($customerId: ID!, $customerName: String!, $customerAddress: String!, $customerIdentityNumber: Int!) {
      //       updateCustomer(id: $customerId, name: $customerName, address: $customerAddress, identityNumber: $customerIdentityNumber) { id }
      //     }
      //   `
      //   : `
      //     mutation CreateCustomer($customerName: String!, $customerAddress: String!, $customerIdentityNumber: Int!) {
      //       createCustomer(name: $customerName, address: $customerAddress, identityNumber: $customerIdentityNumber) { id }
      //     }
      //   `;
      // const errorList = [];
      // if (Regex.ValidateString(customerName))
      //   errorList.push('Nama tidak boleh kosong');
      // if (Regex.ValidateNumber(customerIdentityNumber))
      //   errorList.push('No Identitas tidak boleh kosong');
      // if (Regex.ValidateString(customerAddress))
      //   errorList.push('Alamat tidak boleh kosong');
      // if (Regex.ValidateNumberAllowZero(customerPhone))
      //   errorList.push('No Handphone tidak boleh kosong');
      // if (errorList.length > 0) throw new ValidationError(errorList);
      // await graphQLClient.request(query, {
      //   customerId: parseInt(customerId, 10),
      //   customerName,
      //   customerIdentityNumber: parseInt(customerIdentityNumber, 10),
      //   customerAddress
      // });
      // await this.populateCustomers();
      // ShowSuccess(`Berhasil ${outstandingId} ? 'update' : 'tambah'} customer`);
    } catch (ex) {
      // ShowError(HandleError(ex));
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
      outstandingCustomerId
    } = this.state;

    return (
      <React.Fragment>
        <OutstandingSteps
          stepActive={outStandingStep}
          handlePrevStep={this.handlePrevStep}
          handleNextStep={this.handleNextStep}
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
          <OutstandingBikeStockTable
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            bikeStockSearch={bikeStockSearch}
            bikeStockList={bikeStockList}
            // ==========================================
            // Function
            handleChange={this.handleChange}
          />
        ) : (
          <React.Fragment />
        )}
      </React.Fragment>
    );
  }
}

export default Outstanding;
