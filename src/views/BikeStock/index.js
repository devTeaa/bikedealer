import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import BikeStockTable from '../../components/BikeStock/BikeStockTable';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { HandleError } from '../../components/Error';
import { handlePaging } from '../../components/Table/TableFootPaging';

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
      bikeStockList: [],
      bikeStockSearchPlateNumber: '',
      bikeStockSearchBuyFrom: '',
      bikeStockSearchBuyTo: '',
      bikeStockSearchSellFrom: '',
      bikeStockSearchSellTo: ''
    };

    this.handleChange = this.handleChange.bind(this);

    this.bindBikeStock = this.bindBikeStock.bind(this);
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

  bindBikeStock(data) {
    this.setState({ ...data });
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
      bikeStockList,
      bikeStockSearchPlateNumber,
      bikeStockSearchBuyFrom,
      bikeStockSearchBuyTo,
      bikeStockSearchSellFrom,
      bikeStockSearchSellTo
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/bikestock/id">
            Form Bike Stock
          </Link>
        </div>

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
    );
  }
}

export default BikeStock;
