import React, { Component } from 'react';

import BikeStockForm from '../../components/BikeStock/BikeStockForm';
import { arrayValueWhereInt } from '../../components/_prototype';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import graphQLClient from '../../config';
import CustomerTable from '../../components/Customer/CustomerTable';
import { handlePaging } from '../../components/Table/TableFootPaging';

class BikeStockFormView extends Component {
  constructor(props) {
    super(props);

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      vendorList: [],
      brandList: [],
      sourceList: [],
      bikeStockId: '',
      bikeStockSourceId: '',
      bikeStockVendorId: '',
      bikeStockVendor: '',
      bikeStockBrandId: '',
      bikeStockBrand: '',
      bikeStockPlateNumber: '',
      bikeNoRangka: '',
      bikeNoMesin: '',
      bikeManufDate: '',
      bikeBpkpId: '',
      bikeWarna: '',
      bikeHargaBeli: '',
      // Customer
      pagingIndex: 0,
      pagingCount: 3,
      totalCount: 0,
      customerSearch: '',
      customerList: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleClear = this.handleClear.bind(this);

    // Customer
    this.bindCustomer = this.bindCustomer.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleSearch = this.handleSearch.bind(this);

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    try {
      await this.populateBikeStock();
      this.populateCustomers();
    } catch (ex) {
      ShowError(HandleError(ex));
    }
  }

  async populateBikeStock() {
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

        const queryStockDetail = `
          query StocksConnection(
            $first: Int!, 
            $offset: Int!,
            $filter: StockLogicalInputType
            ) {
            stocksConnection(first: $first, offset: $offset, isActive: true, filter: $filter) {
              stocks {
                  id,
                  no_mesin,
                  no_rangka,
                  plate_number,
                  manuf_date,
                  no_bpkp,
                  warna,
                  harga_beli,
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

        const sourceList = sources
          .map(item => ({
            sourceId: item.id,
            sourceName: item.description
          }));

        this.setState({ vendorList, brandList, sourceList });

        const {
          match: {
            params: { id: routeId }
          }
        } = this.props;

        if (routeId && parseInt(routeId, 10)) {
          const {
            stocksConnection: {
              stocks: [stock]
            }
          } = await graphQLClient.request(queryStockDetail, {
            first: 1,
            offset: 0,
            filter: {
              and: {
                id: { equal: routeId }
              }
            }
          });

          this.setState({
            bikeStockId: stock.id,
            bikeStockSourceId: stock.source.id,
            bikeStockVendorId: stock.brand.vendor.id,
            bikeStockVendor: stock.brand.vendor.name,
            bikeStockBrandId: stock.brand.id,
            bikeStockBrand: stock.brand.name,
            bikeStockPlateNumber: stock.plate_number,
            bikeNoRangka: stock.no_rangka,
            bikeNoMesin: stock.no_mesin,
            bikeManufDate: stock.manuf_date,
            bikeBpkpId: stock.no_bpkp,
            bikeWarna: stock.warna,
            bikeHargaBeli: stock.harga_beli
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
        bikeNoRangka,
        bikeNoMesin,
        bikeManufDate,
        bikeBpkpId,
        bikeWarna,
        bikeHargaBeli
      } = this.state;

      const query = bikeStockId
        ? `
          mutation UpdateStock(
            $bikeStockId: ID!, 
            $bikeStockSourceId: ID!, 
            $bikeStockBrandId: ID!, 
            $bikeStockPlateNumber: String!, 
            $bikeNoRangka: String!,
            $bikeNoMesin: String!,
            $bikeManufDate: String!,
            $bikeBpkpId: String!,
            $bikeWarna: String!,
            $bikeHargaBeli: Int!
            ) 
            {
            updateStock(
              id: $bikeStockId, 
              sourceId: $bikeStockSourceId, 
              brandId: $bikeStockBrandId, 
              plateNumber: $bikeStockPlateNumber, 
              noRangka: $bikeNoRangka,
              noMesin: $bikeNoMesin,
              manufDate: $bikeManufDate,
              noBpkp: $bikeBpkpId,
              warna: $bikeWarna,
              hargaBeli: $bikeHargaBeli
            ) { id }
          }
        `
        : `
         mutation CreateStock(
           $bikeStockSourceId: ID!, 
           $bikeStockBrandId: ID!, 
           $bikeStockPlateNumber: String!, 
           $bikeNoRangka: String!,
           $bikeNoMesin: String!,
           $bikeManufDate: String!,
           $bikeBpkpId: String!,
           $bikeWarna: String!,
           $bikeHargaBeli: Int!
           ) {
            createStock(
              sourceId: $bikeStockSourceId, 
              brandId: $bikeStockBrandId, 
              plateNumber: $bikeStockPlateNumber, 
              noRangka: $bikeNoRangka,
              noMesin: $bikeNoMesin,
              manufDate: $bikeManufDate,
              noBpkp: $bikeBpkpId,
              warna: $bikeWarna,
              hargaBeli: $bikeHargaBeli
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

      if (Regex.ValidateString(bikeNoRangka))
        errorList.push('Nomor rangka tidak boleh kosong');

      if (Regex.ValidateString(bikeNoMesin))
        errorList.push('Nomor mesin tidak boleh kosong');

      if (Regex.ValidateString(bikeManufDate))
        errorList.push('Tahun perakitan tidak boleh kosong');
        
      if (Regex.ValidateNumber(bikeHargaBeli))
        errorList.push('Harga beli tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        bikeStockId: parseInt(bikeStockId, 10),
        bikeStockSourceId: parseInt(bikeStockSourceId, 10),
        bikeStockBrandId: parseInt(bikeStockBrandId, 10),
        bikeStockVendorId: parseInt(bikeStockVendorId, 10),
        bikeStockPlateNumber,
        bikeNoRangka,
        bikeNoMesin,
        bikeManufDate,
        bikeBpkpId,
        bikeWarna,
        bikeHargaBeli: parseInt(bikeHargaBeli, 10)
      });

      this.handleClear();

      ShowSuccess(`Berhasil ${bikeStockId ? 'update' : 'tambah'} stock`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  handleClear() {
    this.setState({
      bikeStockId: '',
      bikeStockVendorId: '',
      bikeStockVendor: '',
      bikeStockBrandId: '',
      bikeStockBrand: '',
      bikeStockPlateNumber: '',
      bikeNoRangka: '',
      bikeNoMesin: '',
      bikeManufDate: '',
      bikeBpkpId: '',
      bikeWarna: '',
      bikeHargaBeli: 0
    });
  }

  // Customer
  // ==========================================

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
                  id,
                  name,
                  address,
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
          customerId: item.id,
          customerName: item.name,
          customerAddress: item.address,
          customerIdentityNumber: item.identity_number,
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

  bindCustomer(data) {}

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
      bikeNoRangka,
      bikeNoMesin,
      bikeManufDate,
      bikeBpkpId,
      bikeWarna,
      bikeHargaBeli,
      // Customer
      pagingIndex,
      pagingCount,
      totalCount,
      customerSearch,
      customerList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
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
          handleChange={this.handleChange}
          handlePaging={this.handlePaging}
          handleSearch={this.handleSearch}
        />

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
          bikeNoRangka={bikeNoRangka}
          bikeNoMesin={bikeNoMesin}
          bikeManufDate={bikeManufDate}
          bikeBpkpId={bikeBpkpId}
          bikeWarna={bikeWarna}
          bikeHargaBeli={bikeHargaBeli}
          // ==========================================
          // Function
          handleChange={this.handleChange}
          handleDropdownSearch={this.handleDropdownSearch}
          handleSubmit={this.handleSubmit}
          handleClear={this.handleClear}
        />
      </div>
    );
  }
}

export default BikeStockFormView;
