import React, { Component } from 'react';
import numeral from 'numeral';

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
      bikeStockSell: '',
      bikeStockSearchPlateNumber: '',
      bikeStockSearchBuyFrom: '',
      bikeStockSearchBuyTo: '',
      bikeStockSearchSellFrom: '',
      bikeStockSearchSellTo: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);

    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindBikeStock = this.bindBikeStock.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleSearchBikeStock = this.handleSearchBikeStock.bind(this);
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
          query VendorsBrandsConnection(
            $first: Int!, 
            $offset: Int!
            ) {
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
            },
            sourcesConnection {
              sources {
                id,
                description
              }
            }
          }
        `;

        const {
          vendorsConnection: { vendors },
          brandsConnection: { brands },
          sourcesConnection: { sources }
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

        const sourceList = sources.map(item => ({
          sourceId: item.id,
          sourceName: item.description
        }));

        this.setState({ vendorList, brandList, sourceList });

        const query = `
          query StocksConnection(
            $first: Int!, 
            $offset: Int!,
            $filter: StockFilterInputType
            ) {
            stocksConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
              stocks {
                  id,
                  plate_number,
                  buy,
                  sell,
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
          `;

        const {
          pagingCount,
          bikeStockSearchPlateNumber,
          bikeStockSearchBuyFrom,
          bikeStockSearchBuyTo,
          bikeStockSearchSellFrom,
          bikeStockSearchSellTo
        } = this.state;

        const {
          stocksConnection: { totalCount, stocks }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingIndex * pagingCount,
          filter: {
            plate_number: { ilike: `%${bikeStockSearchPlateNumber}%` },
            buy: {
              between: [
                bikeStockSearchBuyFrom
                  ? numeral(bikeStockSearchBuyFrom).value()
                  : 0,
                bikeStockSearchBuyTo ? numeral(bikeStockSearchBuyTo).value() : 0
              ]
            },
            sell: {
              between: [
                bikeStockSearchSellFrom
                  ? numeral(bikeStockSearchSellFrom).value()
                  : 0,
                bikeStockSearchSellTo
                  ? numeral(bikeStockSearchSellTo).value()
                  : 0
              ]
            }
          }
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockBuy: item.buy,
          bikeStockSell: item.sell,
          bikeStockSourceId: item.source.id,
          bikeStockSource: item.source.name,
          bikeStockBrandId: item.brand.id,
          bikeStockBrand: item.brand.name,
          bikeStockVendorId: item.brand.vendor.id,
          bikeStockVendor: item.brand.vendor.name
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

  async handleSubmit(e) {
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

      const query = bikeStockId
        ? `
          mutation UpdateStock(
            $bikeStockId: ID!, 
            $bikeStockSourceId: ID!, 
            $bikeStockBrandId: ID!, 
            $bikeStockPlateNumber: String!, 
            $bikeStockBuy: Int!, 
            $bikeStockSell: Int!
            ) 
            {
            updateStock(
              id: $bikeStockId, 
              sourceId: $bikeStockSourceId, 
              brandId: $bikeStockBrandId, 
              plateNumber: $bikeStockPlateNumber, 
              buy: $bikeStockBuy, 
              sell: $bikeStockSell
            ) { id }
          }
        `
        : `
         mutation CreateStock(
           $bikeStockSourceId: ID!, 
           $bikeStockBrandId: ID!, 
           $bikeStockPlateNumber: String!, 
           $bikeStockBuy: Int!, 
           $bikeStockSell: Int!
           ) {
            createStock(
              sourceId: $bikeStockSourceId, 
              brandId: $bikeStockBrandId, 
              plateNumber: $bikeStockPlateNumber, 
              buy: $bikeStockBuy, 
              sell: $bikeStockSell
            ) { id }
          }
        `;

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

      await graphQLClient.request(query, {
        bikeStockId: parseInt(bikeStockId, 10),
        bikeStockSourceId: parseInt(bikeStockSourceId, 10),
        bikeStockBrandId: parseInt(bikeStockBrandId, 10),
        bikeStockVendorId: parseInt(bikeStockVendorId, 10),
        bikeStockPlateNumber,
        bikeStockBuy: numeral(bikeStockBuy).value(),
        bikeStockSell: numeral(bikeStockSell).value()
      });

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
      try {
        const query = `
         mutation DeleteStock($bikeStockId: ID!) {
            deleteStock(id: $bikeStockId) { id }
          }
        `;

        const { bikeStockId } = data;

        await graphQLClient.request(query, {
          bikeStockId
        });

        await this.populateBikeStock();

        this.handleClear();

        ShowSuccess('Berhasil menghapus data');
      } catch (ex) {
        ShowError(HandleError(ex));
      }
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

  async handleSearchBikeStock(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      await this.populateBikeStock();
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
      bikeStockList,
      bikeStockId,
      bikeStockSourceId,
      bikeStockVendorId,
      bikeStockVendor,
      bikeStockBrandId,
      bikeStockBrand,
      bikeStockPlateNumber,
      bikeStockBuy,
      bikeStockSell,
      bikeStockSearchPlateNumber,
      bikeStockSearchBuyFrom,
      bikeStockSearchBuyTo,
      bikeStockSearchSellFrom,
      bikeStockSearchSellTo
    } = this.state;

    return (
      <div className="columns is-desktop">
        <div className="column is-3-fullhd">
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
        <div className="column">
          <BikeStockTable
            // Base
            isLoading={isLoading}
            totalCount={totalCount}
            pagingCount={pagingCount}
            pagingIndex={pagingIndex}
            // ==========================================
            // State
            bikeStockList={bikeStockList}
            bikeStockSearchPlateNumber={bikeStockSearchPlateNumber}
            bikeStockSearchBuyFrom={bikeStockSearchBuyFrom}
            bikeStockSearchBuyTo={bikeStockSearchBuyTo}
            bikeStockSearchSellFrom={bikeStockSearchSellFrom}
            bikeStockSearchSellTo={bikeStockSearchSellTo}
            // ==========================================
            // Function
            bindBikeStock={this.bindBikeStock}
            handleChange={this.handleChange}
            handleDelete={this.handleDelete}
            handlePaging={this.handlePaging}
            handleSearchBikeStock={this.handleSearchBikeStock}
          />
        </div>
      </div>
    );
  }
}

export default BikeStock;
