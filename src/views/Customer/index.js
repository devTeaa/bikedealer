import React, { Component } from 'react';

import CustomerTable from '../../components/Customer/CustomerTable';
import CustomerForm from '../../components/Customer/CustomerForm';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import LoginContext from '../../context/LoginContext';
import { handlePaging } from '../../components/Table/TableFootPaging';

class Customer extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      pagingIndex: 0,
      pagingCount: 10,
      totalCount: 0,
      // ==========================================
      // State
      customerSearch: '',
      customerId: 0,
      customerName: '',
      customerIdentityNumber: '',
      customerAddress: '',
      customerPhone: '',
      customerKK: '',
      customerComment: '',
      customerList: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindCustomer = this.bindCustomer.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleSearch = this.handleSearch.bind(this);

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateCustomers();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateCustomers(pagingIndex = 0) {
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
                totalCount,
                customers {
                  row_number,
                  id,
                  name,
                  address,
                  total_sisa_piutang,
                  identity_number,
                  phone,
                  kk_id,
                  comment
                }
              }
            }
          `;

        const { pagingCount, customerSearch } = this.state;

        const {
          customersConnection: { totalCount, customers }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingIndex * pagingCount,
          filter: {
            name: { ilike: `%${customerSearch}%` },
            address: { ilike: `%${customerSearch}%` },
            identity_number: { ilike: `%${customerSearch}%` },
            phone: { ilike: `%${customerSearch}%` }
          }
        });

        const customerList = customers.map(item => ({
          customerRowNumber: item.row_number,
          customerId: item.id,
          customerName: item.name,
          customerAddress: item.address,
          customerIdentityNumber: item.identity_number,
          customerTotalSisaPiutang: item.total_sisa_piutang,
          customerPhone: item.phone,
          customerKK: item.kk_id,
          customerComment: item.comment || ''
        }));

        this.setState({ totalCount, customerList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        customerId,
        customerName,
        customerIdentityNumber,
        customerAddress,
        customerPhone,
        customerKK,
        customerComment
      } = this.state;

      const query = customerId
        ? `
          mutation UpdateCustomer(
            $customerId: ID!, 
            $customerName: String!, 
            $customerAddress: String!, 
            $customerPhone: String!,
            $customerIdentityNumber: String!,
            $customerKK: String!,
            $customerComment: String!
            ) {
            updateCustomer(
              id: $customerId, 
              name: $customerName, 
              address: $customerAddress, 
              phone: $customerPhone, 
              identityNumber: $customerIdentityNumber,
              kkId: $customerKK,
              comment: $customerComment
            ) { id }
          }
        `
        : `
          mutation CreateCustomer(
            $customerName: String!, 
            $customerAddress: String!, 
            $customerPhone: String!, 
            $customerIdentityNumber: String!,
            $customerKK: String!,
            $customerComment: String!
            ) {
            createCustomer(
              name: $customerName, 
              address: $customerAddress, 
              phone: $customerPhone, 
              identityNumber: $customerIdentityNumber,
              kkId: $customerKK,
              comment: $customerComment
            ) { id }
          }
        `;

      const errorList = [];
      if (Regex.ValidateString(customerName))
        errorList.push('Nama tidak boleh kosong');

      if (Regex.ValidateNumber(customerIdentityNumber))
        errorList.push('No Identitas tidak boleh kosong');

      if (Regex.ValidateString(customerAddress))
        errorList.push('Alamat tidak boleh kosong');

      if (Regex.ValidateNumberAllowZero(customerPhone))
        errorList.push('No Handphone tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        customerId: parseInt(customerId, 10),
        customerName,
        customerIdentityNumber,
        customerAddress,
        customerPhone,
        customerKK,
        customerComment
      });

      await this.populateCustomers();

      this.handleClear();

      ShowSuccess(`Berhasil ${customerId ? 'update' : 'tambah'} customer`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  bindCustomer(data) {
    this.setState({ ...data });
  }

  handleClear() {
    this.setState({
      customerId: '',
      customerName: '',
      customerIdentityNumber: '',
      customerAddress: '',
      customerPhone: '',
      customerKK: '',
      customerComment: ''
    });
  }

  async handleSearch(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      await this.populateCustomers();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      this.setState({ isLoading: true });

      try {
        const query = `
         mutation DeleteCustomer($customerId: ID!) {
            deleteCustomer(id: $customerId) { id }
          }
        `;

        const { customerId } = data;

        await graphQLClient.request(query, {
          customerId
        });

        await this.populateCustomers();

        this.handleClear();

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

      await this.populateCustomers(pagingIndex);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      isLoading,
      totalCount,
      pagingCount,
      pagingIndex,
      // ==========================================
      customerSearch,
      customerId,
      customerName,
      customerIdentityNumber,
      customerAddress,
      customerPhone,
      customerKK,
      customerComment,
      customerList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1 scrollable-table-div">
        <CustomerForm
          // Base
          isLoading={isLoading}
          // ==========================================
          // State
          customerId={customerId}
          customerName={customerName}
          customerIdentityNumber={customerIdentityNumber}
          customerAddress={customerAddress}
          customerPhone={customerPhone}
          customerKK={customerKK}
          customerComment={customerComment}
          // ==========================================
          // Function
          handleChange={this.handleChange}
          handleSubmit={this.handleSubmit}
          handleClear={this.handleClear}
          handleDelete={this.handleDelete}
        />
        <CustomerTable
          // Base
          isLoading={isLoading}
          totalCount={totalCount}
          pagingIndex={pagingIndex}
          pagingCount={pagingCount}
          // ==========================================
          // State
          customerSearch={customerSearch}
          customerList={customerList}
          // ==========================================
          // Function
          bindCustomer={this.bindCustomer}
          handleChange={this.handleChange}
          handleDelete={this.handleDelete}
          handlePaging={this.handlePaging}
          handleSearch={this.handleSearch}
        />
      </div>
    );
  }
}

Customer.contextType = LoginContext;

export default Customer;
