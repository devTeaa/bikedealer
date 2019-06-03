import React, { Component } from 'react';

import BikeStockForm from '../../components/BikeStock/BikeStockForm';
import BikeStockTable from '../../components/BikeStock/BikeStockTable';

import { arrayValueWhereInt } from '../../components/_prototype';

class BikeStock extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      vendorList: [
        {
          vendorId: 1,
          vendorName: 'Yamaha'
        },
        {
          vendorId: 2,
          vendorName: 'Honda'
        }
      ],
      brandList: [
        {
          brandId: 1,
          vendorId: 1,
          brandName: 'Jupiter MX'
        },
        {
          brandId: 2,
          vendorId: 2,
          brandName: 'Supra X'
        }
      ],
      bikeStockList: [
        {
          bikeStockId: 1,
          bikeStockSourceId: 1,
          bikeStockVendorId: 1,
          bikeStockVendor: 'Yamaha',
          bikeStockBrandId: 1,
          bikeStockBrand: 'Jupiter MX',
          bikeStockPlateNumber: 'BP 2012 WA',
          bikeStockBuy: 12000000,
          bikeStockSell: 1300000
        },
        {
          bikeStockId: 2,
          bikeStockSourceId: 2,
          bikeStockVendorId: 2,
          bikeStockVendor: 'Yamaha',
          bikeStockBrandId: 2,
          bikeStockBrand: 'Jupiter MX',
          bikeStockPlateNumber: 'BP 2012 WA',
          bikeStockBuy: 12000000,
          bikeStockSell: 1300000
        },
        {
          bikeStockId: 3,
          bikeStockSourceId: 3,
          bikeStockVendorId: 2,
          bikeStockVendor: 'Yamaha',
          bikeStockBrandId: 2,
          bikeStockBrand: 'Jupiter MX',
          bikeStockPlateNumber: 'BP 2012 WA',
          bikeStockBuy: 12000000,
          bikeStockSell: 1300000
        }
      ],
      bikeStockId: '',
      bikeStockVendorId: '',
      bikeStockVendor: '',
      bikeStockBrandId: '',
      bikeStockBrand: '',
      bikeStockPlateNumber: '',
      bikeStockBuy: '',
      bikeStockSell: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleDropdownSearch(e) {
    this.setState({ [e.dataset.name]: e.dataset.value });

    if (e.dataset.name === 'bikeStockVendorId') {
      const { vendorList } = this.state;

      this.setState({
        bikeStockVendor: arrayValueWhereInt(
          vendorList,
          'vendorId',
          'vendorName',
          e.dataset.value
        )
      });

      this.setState({ bikeStockBrand: '', bikeStockBrandId: '' });
    } else if (e.dataset.name === 'bikeStockBrandId') {
      const { brandList } = this.state;

      this.setState({
        bikeStockBrand: arrayValueWhereInt(
          brandList,
          'brandId',
          'brandName',
          e.dataset.value
        )
      });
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
      bikeStockId,
      bikeStockVendorId,
      bikeStockVendor,
      bikeStockBrandId,
      bikeStockBrand,
      bikeStockPlateNumber,
      bikeStockBuy,
      bikeStockSell,
      bikeStockList
    } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <BikeStockForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            vendorList={vendorList}
            brandList={brandList}
            bikeStockId={bikeStockId}
            bikeStockVendorId={bikeStockVendorId}
            bikeStockVendor={bikeStockVendor}
            bikeStockBrandId={bikeStockBrandId}
            bikeStockBrand={bikeStockBrand}
            bikeStockPlateNumber={bikeStockPlateNumber}
            bikeStockSell={bikeStockSell}
            bikeStockBuy={bikeStockBuy}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleDropdownSearch={this.handleDropdownSearch}
          />
        </div>
        <div className="column is-offset-1">
          <BikeStockTable
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            bikeStockList={bikeStockList}
          />
        </div>
      </div>
    );
  }
}

export default BikeStock;
