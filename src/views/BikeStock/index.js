import React, { Component } from 'react';

import BikeStockForm from '../../components/BikeStock/BikeStockForm';
import BikeStockTable from '../../components/BikeStock/BikeStockTable';

import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';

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
      sourceList: [
        {
          sourceId: 1,
          sourceName: 'Second'
        },
        {
          sourceId: 2,
          sourceName: 'Baru'
        },
        {
          sourceId: 3,
          sourceName: 'BPKB'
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
          bikeStockBuy: 1200000,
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
          bikeStockBuy: 1200000,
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
          bikeStockBuy: 1200000,
          bikeStockSell: 1300000
        }
      ],
      bikeStockId: '',
      bikeStockSourceId: '',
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

    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindBikeStock = this.bindBikeStock.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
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

  handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        bikeStockId,
        bikeStockSourceId,
        bikeStockVendorId,
        bikeStockBrandId,
        bikeStockPlateNumber,
        bikeStockBuy,
        bikeStockSell
      } = this.state;

      const errorList = [];

      if (Regex.ValidateNumber(bikeStockSourceId))
        errorList.push('Jenis stock tidak boleh kosong');

      if (Regex.ValidateNumber(bikeStockVendorId))
        errorList.push('Vendor tidak boleh kosong');

      if (Regex.ValidateString(bikeStockBrandId))
        errorList.push('Brand tidak boleh kosong');

      if (Regex.ValidateString(bikeStockPlateNumber))
        errorList.push('Nomor plat tidak boleh kosong');

      if (Regex.ValidateString(bikeStockBuy))
        errorList.push('Nilai jual tidak boleh kosong');

      if (Regex.ValidateString(bikeStockSell))
        errorList.push('Nilai jual tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      const bikeStockData = {
        id: parseInt(bikeStockId, 10),
        source_id: parseInt(bikeStockSourceId, 10),
        brand_id: parseInt(bikeStockBrandId, 10),
        vendor_id: parseInt(bikeStockVendorId, 10),
        plate_number: bikeStockPlateNumber,
        buy: parseInt(bikeStockBuy, 10),
        sell: parseInt(bikeStockSell, 10)
      };

      console.log(bikeStockData);

      ShowSuccess(`Berhasil ${bikeStockId ? 'update' : 'tambah'} vendor`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  bindBikeStock(data) {
    this.setState({ ...data });
  }

  handleClear() {
    this.setState({
      bikeStockId: '',
      bikeStockVendorId: '',
      bikeStockVendor: '',
      bikeStockBrandId: '',
      bikeStockBrand: '',
      bikeStockPlateNumber: '',
      bikeStockBuy: '',
      bikeStockSell: ''
    });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      ShowSuccess('Berhasil menghapus data');
      this.setState({ ...data });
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
      sourceList,
      bikeStockId,
      bikeStockSourceId,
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
            sourceList={sourceList}
            bikeStockId={bikeStockId}
            bikeStockSourceId={bikeStockSourceId}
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
            handleSubmit={this.handleSubmit}
            handleClear={this.handleClear}
          />
        </div>
        <div className="column is-offset-1">
          <BikeStockTable
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            bikeStockList={bikeStockList}
            // ==========================================
            // Function
            bindBikeStock={this.bindBikeStock}
            handleDelete={this.handleDelete}
          />
        </div>
      </div>
    );
  }
}

export default BikeStock;
