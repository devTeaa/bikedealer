import React, { Component } from 'react';
import { Link } from 'react-router-dom';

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
      sourceList: [],
      bikeStockList: [],
      bikeStockSearch: '',
      bikeStockFilterSource: ''
    };

    this.handleChange = this.handleChange.bind(this);

    this.bindBikeStock = this.bindBikeStock.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handlePaging = this.handlePaging.bind(this);
    this.handleSearchBikeStock = this.handleSearchBikeStock.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateBikeStock();
      await this.populateSource();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateSource() {
    return new Promise(async (resolve, reject) => {
      try {
        const querySource = `
          query SourceConnection {
            sourcesConnection {
              sources {
                id,
                description
              }
            }
          }
        `;

        const {
          sourcesConnection: { sources }
        } = await graphQLClient.request(querySource);

        const sourceList = sources
          .map(item => ({
            sourceId: item.id,
            sourceName: item.description
          }));

        this.setState({ sourceList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async populateBikeStock(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query StocksConnection(
            $first: Int!, 
            $offset: Int!,
            $filter: StockLogicalInputType
            ) {
            stocksConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
              totalCount
              stocks {
                  id
                  plate_number
                  no_rangka
                  no_mesin
                  manuf_date
                  no_bpkp
                  warna
                  brand {
                    id
                    name
                    vendor {
                      id
                      name
                    }
                  },
                  source {
                    id
                    description
                  }
                }
              }
            }
          `;

        const { pagingCount, bikeStockSearch, bikeStockFilterSource } = this.state;

        const filterBikeStock = {
          and: {
            brand_name: { ilike: `%${bikeStockSearch}%` },
            vendor_name: { ilike: `%${bikeStockSearch}%` },
            plate_number: { ilike: `%${bikeStockSearch}%` },
            no_rangka: { ilike: `%${bikeStockSearch}%` },
            no_mesin: { ilike: `%${bikeStockSearch}%` },
          }
        }

        if (bikeStockFilterSource) {
          filterBikeStock.and.source_id = { equal: `${bikeStockFilterSource}` }
        }

        const {
          stocksConnection: { totalCount, stocks }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingIndex * pagingCount,
          isActive: true,
          filter: filterBikeStock
        });

        const bikeStockList = stocks.map(item => ({
          bikeStockId: item.id,
          bikeStockPlateNumber: item.plate_number,
          bikeStockNoRangka: item.no_rangka,
          bikeStockNoMesin: item.no_mesin,
          bikeStockManufDate: item.manuf_date,
          bikeStockBpkpId: item.no_bpkp || '',
          bikeStockWarna: item.warna || '',
          bikeStockSourceId: item.source.id,
          bikeStockSource: item.source.description,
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

      await this.populateBikeStock(pagingIndex);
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
      sourceList,
      bikeStockList,
      bikeStockSearch,
      bikeStockFilterSource
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/bikestock/new">
            Form Bike Stock
          </Link>

          <span className='flex-el-1 m-l-1 align-self-center'>
            Total: { totalCount }
          </span>
        </div>

        <BikeStockTable
          // Base
          isLoading={isLoading}
          totalCount={totalCount}
          pagingCount={pagingCount}
          pagingIndex={pagingIndex}
          // ==========================================
          // State
          sourceList={sourceList}
          bikeStockList={bikeStockList}
          bikeStockSearch={bikeStockSearch}
          bikeStockFilterSource={bikeStockFilterSource}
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
