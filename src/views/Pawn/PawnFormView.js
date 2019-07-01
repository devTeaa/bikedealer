import React, { Component } from 'react';
import numeral from 'numeral';

import graphQLClient from '../../config';
import DropdownSearch from '../../components/DropdownSearch';
import HorizontalInput, {
  HorizontalButton
} from '../../components/Form/HorizontalForm';

import { arrayValueWhereInt } from '../../components/_prototype';
import { ShowError } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';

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
      // pawnSourceId: 3,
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

  render() {
    const {
      // Base
      isLoading,
      // ==========================================
      // State
      vendorList,
      brandList,
      pawnId,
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
        <div className="column flex flex-as-column flex-g-1" />

        <div className="column is-two-fifths">
          <form autoComplete="off">
            <HorizontalInput labelText="Vendor" htmlForText="bikeStockVendor">
              <DropdownSearch
                options={dropdownVendorList}
                stateName="pawnVendorId"
                stateValue={pawnVendor}
                handleChangeProps={this.handleDropdownSearch}
              />
            </HorizontalInput>

            <HorizontalInput labelText="Brand" htmlForText="bikeStockBrand">
              <DropdownSearch
                options={dropdownBrandList}
                stateName="pawnBrandId"
                stateValue={pawnBrand}
                handleChangeProps={this.handleDropdownSearch}
              />
            </HorizontalInput>

            <HorizontalInput
              labelText="Nomor Plat"
              htmlForText="pawnPlateNumber"
            >
              <input
                name="pawnPlateNumber"
                className="input"
                type="text"
                placeholder="BP 1234 WA"
                disabled={isLoading}
                value={pawnPlateNumber}
                onChange={this.handleChange}
              />
            </HorizontalInput>

            <HorizontalInput labelText="Nilai Gadai" htmlForText="pawnValue">
              <input
                name="pawnValue"
                className="input"
                type="text"
                placeholder="Rupiah"
                disabled={isLoading}
                value={pawnValue ? numeral(pawnValue).format('0,0') : ''}
                onChange={this.handleChange}
              />
            </HorizontalInput>

            <HorizontalButton
              isLoading={isLoading}
              stateId={pawnId}
              handleSubmit={this.handleSubmit}
              // handleClear={handleClear}
            />
          </form>
        </div>
      </div>
    );
  }
}

export default PawnFormView;
