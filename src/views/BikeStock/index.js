import React, { Component } from 'react';

import BikeStockForm from '../../components/BikeStock/BikeStockForm';
import BikeStockTable from '../../components/BikeStock/BikeStockTable';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import { handlePaging } from '../../components/Table/TableFootPaging';
import { arrayValueWhereInt } from '../../components/_prototype';

class BikeStock extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      totalCount: 0,
      pagingCount: 5,
      pagingIndex: 0,
      // ==========================================
      // State
      vendorList: [],
      brandList: [],
      sourceList: [],
      bikeStockList: [],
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

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateBikeStock();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateBikeStock(pagingIndex = 0) {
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

        const query = `
          query StocksConnection($first: Int!, $offset: Int!) {
            stocksConnection(first: $first, offset: $offset, isActive: true) {
              totalCount,
              stocks {
                id,
                plate_number,
                buy,
                sell,
                brand {
                  id
                }
              }
            }
          }
        `;

        const { pagingCount } = this.state;

        const {
          stocksConnection: { totalCount, stocks }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingIndex * pagingCount
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockBuy: item.buy,
          bikeStockSell: item.sell,
          bikeStockBrandId: item.brand.id
        }));

        this.setState({ totalCount, bikeStockList });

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
      this.handleClear();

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
      // Base
      isLoading,
      totalCount,
      pagingCount,
      pagingIndex,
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
            totalCount={totalCount}
            pagingCount={pagingCount}
            pagingIndex={pagingIndex}
            // ==========================================
            // State
            bikeStockList={bikeStockList}
            // ==========================================
            // Function
            bindBikeStock={this.bindBikeStock}
            handleDelete={this.handleDelete}
            handlePaging={this.handlePaging}
          />
        </div>
      </div>
    );
  }
}

export default BikeStock;
