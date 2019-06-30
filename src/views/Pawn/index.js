import React, { Component } from 'react';
import numeral from 'numeral';

import graphQLClient from '../../config';

import { arrayValueWhereInt } from '../../components/_prototype';
import { ShowError } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import PawnCustomerForm from '../../components/Pawn/PawnCustomerForm';
import PawnBikeStockForm from '../../components/Pawn/PawnBikeStockForm';

class Pawn extends Component {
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
      // pawnSourceId: 3,
      pawnCustomerIdentityNumber: '',
      pawnCustomer: {},
      pawnVendorId: '',
      pawnVendor: '',
      pawnBrandId: '',
      pawnBrand: '',
      pawnPlateNumber: '',
      pawnValue: ''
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
      await this.populatePawn();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populatePawn() {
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
    } else if (e.dataset.name === 'bikeStockBrandId') {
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

  handleSubmit(e) {
    e.preventDefault();

    try {
      const {
        // pawnId,
        // pawnSourceId,
        pawnVendorId,
        // pawnVendor,
        pawnBrandId,
        // pawnBrand,
        pawnPlateNumber,
        pawnValue
      } = this.state;

      // const bikeStockQuery = `
      //   mutation CreateStock($pawnSourceId, $pawnBrandId: ID!, $pawnPlateNumber: String!, $pawnValue: Int!) {
      //     createStock(sourceId: $pawnSourceId, brandId: $pawnBrandId, plateNumber: $pawnPlateNumber, buy: $pawnValue, sell: $pawnValue) { id }
      //   }
      // `;

      // const pawnQuery = ``;

      const errorList = [];

      if (Regex.ValidateNumber(pawnVendorId))
        errorList.push('Jenis vendor harus di pilih');

      if (Regex.ValidateNumber(pawnBrandId))
        errorList.push('Jenis brand harus di pilih');

      if (Regex.ValidateString(pawnPlateNumber))
        errorList.push('Nomor plat harus di pilih');

      if (Regex.ValidateNumber(numeral(pawnValue).value()))
        errorList.push('Nilai gadai harus di pilih');

      if (errorList.length > 0) throw new ValidationError(errorList);

      console.log({
        pawnSourceId: 3,
        pawnBrandId,
        pawnPlateNumber,
        pawnValue: numeral(pawnValue).value()
      });
    } catch (ex) {
      ShowError(HandleError(ex));
    }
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
      pawnValue: ''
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
      pawnValue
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
            pawnValue={pawnValue}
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

export default Pawn;
