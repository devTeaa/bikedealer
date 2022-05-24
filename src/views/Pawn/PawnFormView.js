import React, { Component } from 'react';
import numeral from 'numeral';

import moment from 'moment';
import graphQLClient from '../../config';

import { arrayValueWhereInt } from '../../components/_prototype';
import { ShowError, ShowSuccess } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import PawnCustomerForm from '../../components/Pawn/PawnCustomerForm';
import PawnBikeStockForm from '../../components/Pawn/PawnBikeStockForm';

class PawnFormView extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      vendorList: [],
      brandList: [],
      pawnId: '',
      pawnCustomerIdentityNumber: '',
      pawnCustomer: {},
      pawnStockId: '',
      pawnVendorId: '',
      pawnVendor: '',
      pawnBrandId: '',
      pawnBrand: '',
      pawnPlateNumber: '',
      pawnNoRangka: '',
      pawnNoMesin: '',
      pawnManufDate: '',
      pawnDuration: '',
      pawnAngsuran: '',
      // pawnInterest: '',
      pawnInitialPayment: '',
      pawnOTR: '',
      pawnDueDate: moment().format('D')
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleSearchCustomer = this.handleSearchCustomer.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      const {
        match: {
          params: { id }
        }
      } = this.props;

      await this.populatePawn(id);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populatePawn(pawnId = '') {
    return new Promise(async (resolve, reject) => {
      try {
        const queryVendor = `
          query VendorsBrandsConnection($first: Int!, $offset: Int!) {
            vendorsConnection(first: $first, offset: $offset, isActive: true) {
              vendors {
                id,
                name
              }
            },
            brandsConnection(first: $first, offset: $offset, isActive: true) {
              brands {
                id,
                vendor {
                  id
                },
                name
              }
            }
          }
        `;

        const {
          vendorsConnection: { vendors },
          brandsConnection: { brands }
        } = await graphQLClient.request(queryVendor, {
          first: 100,
          offset: 0
        });

        const vendorList = vendors.map(item => ({
          vendorId: item.id,
          vendorName: item.name
        }));

        const brandList = brands.map(item => ({
          brandId: item.id,
          brandName: item.name,
          brandVendorId: item.vendor.id
        }));

        this.setState({ vendorList, brandList });

        if (pawnId) {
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
                    stock {
                      id,
                      otr,
                      plate_number,
                      brand {
                        id,
                        name,
                        vendor {
                          id,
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
              id: { equal: pawnId }
            }
          });

          const transactionCustomer = transactions[0].customer;

          const pawnCustomer = {
            customerId: transactionCustomer.id,
            customerName: transactionCustomer.name,
            customerAddress: transactionCustomer.address,
            customerIdentityNumber: transactionCustomer.identity_number,
            customerPhone: transactionCustomer.phone
          };

          const pawnData = transactions.map(item => ({
            pawnId: item.id,
            pawnStockId: item.transaction_detail[0].stock.id,
            pawnVendorId: item.transaction_detail[0].stock.brand.vendor.id,
            pawnVendor: item.transaction_detail[0].stock.brand.vendor.name,
            pawnBrandId: item.transaction_detail[0].stock.brand.id,
            pawnBrand: item.transaction_detail[0].stock.brand.name,
            pawnPlateNumber: item.transaction_detail[0].stock.plate_number,
            pawnDuration: item.duration,
            pawnAngsuran: item.angsuran,
            pawnDueDate: item.due_day_date,
            pawnInitialPayment: item.initial_payment,
            pawnOTR: item.otr
          }))[0];

          this.setState({
            pawnCustomer,
            pawnCustomerIdentityNumber: pawnCustomer.customerIdentityNumber,
            ...pawnData
          });
        }

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleDropdownSearch(e) {
    this.setState({ [e.dataset.name]: e.dataset.value });

    if (e.dataset.name === 'pawnVendorId') {
      const { vendorList } = this.state;

      this.setState({
        pawnVendor: arrayValueWhereInt(
          vendorList,
          'vendorId',
          'vendorName',
          e.dataset.value
        )
      });

      this.setState({ pawnBrand: '', pawnBrandId: '' });
    } else if (e.dataset.name === 'pawnBrandId') {
      const { brandList } = this.state;

      this.setState({
        pawnBrand: arrayValueWhereInt(
          brandList,
          'brandId',
          'brandName',
          e.dataset.value
        )
      });
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      let { pawnStockId } = this.state;

      const {
        pawnId,
        pawnCustomer,
        pawnVendorId,
        pawnBrandId,
        pawnPlateNumber,
        pawnNoRangka,
        pawnNoMesin,
        pawnManufDate,
        pawnDuration,
        pawnAngsuran,
        pawnDueDate,
        pawnInitialPayment,
        pawnOTR
      } = this.state;

      const { customerId } = pawnCustomer;

      const bikeStockQuery = `
        mutation CreateStock(
          $bikeStockSourceId: ID!, 
          $bikeStockBrandId: ID!, 
          $bikeStockPlateNumber: String!, 
          $bikeNoRangka: String!,
          $bikeNoMesin: String!,
          $bikeManufDate: String!
          ) {
          createStock(
            sourceId: $bikeStockSourceId, 
            brandId: $bikeStockBrandId, 
            plateNumber: $bikeStockPlateNumber, 
            noRangka: $bikeNoRangka,
            noMesin: $bikeNoMesin,
            manufDate: $bikeManufDate
          ) { id }
        }
      `;

      const pawnQuery = pawnId
        ? `
          mutation UpdateTransaction(
              $pawnId: ID!, 
              $pawnCustomerId: ID!, 
              $pawnDuration: Int!, 
              $pawnAngsuran: Int!, 
              $pawnDueDate: Int!, 
              $pawnInitialPayment: Int!, 
              $pawnDetail: [TransactionDetailInput!]
            ) {
            updateTransaction(
              id: $pawnId, 
              customerId: $pawnCustomerId,
              duration: $pawnDuration, 
              angsuran: $pawnAngsuran, 
              dueDayDate: $pawnDueDate,
              initialPayment: $pawnInitialPayment, 
              transactionDetail: $pawnDetail,
            ) { id }
          }
        `
        : `
          mutation CreateTransaction(
              $pawnCustomerId: ID!, 
              $pawnDuration: Int!, 
              $pawnAngsuran: Int!, 
              $pawnDueDate: Int!, 
              $pawnInitialPayment: Int!, 
              $pawnDetail: [TransactionDetailInput!]
            ) {
            createTransaction(
              customerId: $pawnCustomerId,
              duration: $pawnDuration, 
              angsuran: $pawnAngsuran, 
              dueDayDate: $pawnDueDate,
              initialPayment: $pawnInitialPayment, 
              transactionDetail: $pawnDetail,
            ) { id }
          }
        `;

      const errorList = [];

      if (!customerId) errorList.push('Harus pilih pelanggan');

      if (Regex.ValidateNumber(pawnVendorId))
        errorList.push('Jenis vendor harus di pilih');

      if (Regex.ValidateNumber(pawnBrandId))
        errorList.push('Jenis brand harus di pilih');

      if (Regex.ValidateString(pawnPlateNumber))
        errorList.push('Nomor plat harus di pilih');

      if (Regex.ValidateNumber(numeral(pawnAngsuran).value()))
        errorList.push('Nilai gadai harus di pilih');

      if (Regex.ValidateNumber(pawnDuration))
        errorList.push('Masa durasi harus di pilih');

      if (Regex.ValidateNumber(pawnDueDate))
        errorList.push('Tanggal jatuh tempo harus di pilih');

      if (Regex.ValidateNumber(pawnInitialPayment))
        errorList.push('Uang muka harus valid');

      if (errorList.length > 0) throw new ValidationError(errorList);

      if (!pawnStockId) {
        const {
          createStock: { id: bikeStockId }
        } = await graphQLClient.request(bikeStockQuery, {
          bikeStockSourceId: 2,
          bikeStockBrandId: parseInt(pawnBrandId, 10),
          bikeStockVendorId: parseInt(pawnVendorId, 10),
          bikeStockPlateNumber: pawnPlateNumber,
          bikeNoRangka: pawnNoRangka,
          bikeNoMesin: pawnNoMesin,
          bikeManufDate: pawnManufDate
        });

        pawnStockId = bikeStockId;
      }

      await graphQLClient.request(pawnQuery, {
        pawnId: parseInt(pawnId, 10),
        pawnCustomerId: parseInt(customerId, 10),
        pawnTransactionType: 2,
        pawnDuration: parseInt(pawnDuration, 10),
        pawnAngsuran: parseInt(pawnAngsuran, 10),
        pawnDueDate: parseInt(pawnDueDate, 10),
        pawnInitialPayment: parseInt(pawnInitialPayment, 10),
        pawnDetail: [
          {
            stock_id: parseInt(pawnStockId, 10),
            otr: parseInt(pawnOTR, 10)
          }
        ]
      });

      ShowSuccess(`Berhasil ${pawnId ? 'mengupdate' : 'menambah'} gadai`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  handleClear(e) {
    e.preventDefault();

    this.setState({
      pawnCustomerIdentityNumber: '',
      pawnVendorId: '',
      pawnVendor: '',
      pawnBrandId: '',
      pawnBrand: '',
      pawnPlateNumber: '',
      pawnNoMesin: '',
      pawnNoRangka: '',
      pawnManufDate: '',
      pawnAngsuran: '',
      pawnDuration: '',
      pawnDueDate: '',
      pawnInitialPayment: '',
      pawnOTR: ''
    });
  }

  async handleSearchCustomer(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const { pawnCustomerIdentityNumber } = this.state;

      const query = `
        query CustomersConnection(
          $first: Int!,
          $offset: Int!,
          $filter: CustomerFilterInputType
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
                customerIdentityNumber: identity_number,
                customerPhone: phone
            }
          }
        }
      `;

      const {
        customersConnection: { customers: customerList }
      } = await graphQLClient.request(query, {
        first: 1,
        offset: 0,
        filter: {
          identity_number: { like: `%${pawnCustomerIdentityNumber}%` }
        }
      });

      this.setState({ pawnCustomer: customerList[0] });
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      // ==========================================
      // State
      vendorList,
      brandList,
      pawnId,
      pawnCustomerIdentityNumber,
      pawnCustomer,
      pawnVendorId,
      pawnVendor,
      pawnBrand,
      pawnPlateNumber,
      pawnNoRangka,
      pawnNoMesin,
      pawnManufDate,
      pawnOTR,
      pawnDuration,
      pawnAngsuran,
      pawnInitialPayment,
      pawnDueDate
    } = this.state;

    const dropdownVendorList = vendorList.map(item => ({
      name: item.vendorName,
      value: item.vendorId
    }));

    const dropdownBrandList = brandList
      .filter(x => x.brandVendorId === pawnVendorId)
      .map(item => ({
        name: item.brandName,
        value: item.brandId
      }));

    return (
      <div className="columns">
        <div className="column flex flex-as-column flex-g-1">
          <PawnCustomerForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            pawnCustomerIdentityNumber={pawnCustomerIdentityNumber}
            pawnCustomer={pawnCustomer}
            // ==========================================
            // Functions
            handleChange={this.handleChange}
            handleSearchCustomer={this.handleSearchCustomer}
          />
        </div>

        <div className="column">
          <PawnBikeStockForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            pawnId={pawnId}
            pawnVendor={pawnVendor}
            pawnBrand={pawnBrand}
            pawnPlateNumber={pawnPlateNumber}
            pawnNoMesin={pawnNoMesin}
            pawnNoRangka={pawnNoRangka}
            pawnManufDate={pawnManufDate}
            pawnOTR={pawnOTR}
            pawnDuration={pawnDuration}
            pawnAngsuran={pawnAngsuran}
            pawnDueDate={pawnDueDate}
            pawnInitialPayment={pawnInitialPayment}
            dropdownVendorList={dropdownVendorList}
            dropdownBrandList={dropdownBrandList}
            // ==========================================
            // Functions
            handleChange={this.handleChange}
            handleDropdownSearch={this.handleDropdownSearch}
            handleSubmit={this.handleSubmit}
            handleClear={this.handleClear}
          />
        </div>
      </div>
    );
  }
}

export default PawnFormView;
