import React, { Component } from 'react';

import graphQLClient from '../../config';
// import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
// import { ValidationError, HandleError } from '../../components/Error';
// import * as Regex from '../../components/Regex';
// import { handlePaging } from '../../components/Table/TableFootPaging';
import OutstandingSteps from '../../components/Outstanding/OutstandingSteps';
import OutstandingCustomerTable from '../../components/Outstanding/OutstandingCustomerTable';
import OutstandingCustomerDetail from '../../components/Outstanding/OutstandingCustomerDetail';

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
      customerList: []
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

    // Customer
    this.handleSelectCustomer = this.handleSelectCustomer.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateOutstanding();
    } catch (ex) {
      // ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateOutstanding() {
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

        //   const { pagingCount } = this.state;

        //   const {
        //     customersConnection: { totalCount, customers: customerList }
        //   } = await graphQLClient.request(query, {
        //     first: pagingCount,
        //     offset: pagingIndex * pagingCount
        //   });

        this.setState({ customerList });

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
      // ====================
      outstandingCustomerId
    } = this.state;

    return (
      <React.Fragment>
        <div className="flex">
          <button
            type="button"
            className={outStandingStep > 0 ? 'button' : 'none'}
            onClick={() => this.handlePrevStep()}
          >
            Kembali
          </button>

          <button
            type="button"
            className={
              outStandingStep < 2 ? 'button is-success m-l-auto' : 'none'
            }
            onClick={() => this.handleNextStep()}
          >
            Konfirmasi
          </button>
        </div>
        <OutstandingSteps stepActive={outStandingStep} />
        {outStandingStep === 0 ? (
          <div className="flex flex-as-column flex-g-2">
            <OutstandingCustomerDetail
              customerList={customerList}
              outstandingCustomerId={outstandingCustomerId}
            />
            <input
              className="input"
              name="customerSearch"
              type="text"
              value={customerSearch}
              placeholder="Cari berdasarkan nama/ktp/alamat/no telpon"
              onChange={this.handleChange}
            />
            <OutstandingCustomerTable
              // Base
              isLoading={isLoading}
              outStandingStep={outStandingStep}
              // ==========================================
              // State
              customerList={customerList}
              // ==========================================
              // Function
              handleSelectCustomer={this.handleSelectCustomer}
            />
          </div>
        ) : (
          <React.Fragment />
        )}
      </React.Fragment>
    );
  }
}

export default Outstanding;
