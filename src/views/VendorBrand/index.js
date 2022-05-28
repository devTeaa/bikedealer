import React, { Component } from 'react';

import VendorForm from '../../components/Vendor/VendorForm';
import VendorTable from '../../components/Vendor/VendorTable';
import BrandForm from '../../components/Brand/BrandForm';
import BrandTable from '../../components/Brand/BrandTable';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import { handlePaging } from '../../components/Table/TableFootPaging';
import { arrayValueWhereInt } from '../../components/_prototype';

class VendorBrand extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoadingVendor: false,
      totalCountVendor: 0,
      pagingCountVendor: 5,
      pagingIndexVendor: 0,
      isLoadingBrand: false,
      totalCountBrand: 0,
      pagingCountBrand: 5,
      pagingIndexBrand: 0,
      // ==========================================
      // State
      vendorList: [],
      brandList: [],
      // ==========================================
      // Vendor State
      vendorId: '',
      vendorName: '',
      vendorSearch: '',
      // ==========================================
      // Brand State
      brandId: '',
      brandVendor: '',
      brandVendorId: '',
      brandName: '',
      brandSearch: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);

    this.handleSubmitVendor = this.handleSubmitVendor.bind(this);
    this.bindVendor = this.bindVendor.bind(this);
    this.handleClearVendor = this.handleClearVendor.bind(this);
    this.handleDeleteVendor = this.handleDeleteVendor.bind(this);
    this.handlePagingVendor = this.handlePagingVendor.bind(this);
    this.handleSearchVendor = this.handleSearchVendor.bind(this);

    this.handleSubmitBrand = this.handleSubmitBrand.bind(this);
    this.bindBrand = this.bindBrand.bind(this);
    this.handleClearBrand = this.handleClearBrand.bind(this);
    this.handleDeleteBrand = this.handleDeleteBrand.bind(this);
    this.handlePagingBrand = this.handlePagingBrand.bind(this);
    this.handleSearchBrand = this.handleSearchBrand.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoadingVendor: true, isLoadingBrand: true });

    try {
      await this.populateVendor();
      await this.populateBrand();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingVendor: false, isLoadingBrand: false });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleDropdownSearch(e) {
    this.setState({ [e.dataset.name]: e.dataset.value });

    if (e.dataset.name === 'brandVendorId') {
      const { vendorList } = this.state;

      this.setState({
        brandVendor: arrayValueWhereInt(
          vendorList,
          'vendorId',
          'vendorName',
          e.dataset.value
        )
      });
    }
  }

  // #region Vendor

  async populateVendor(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query VendorsConnection(
            $first: Int!,
            $offset: Int!,
            $filter: VendorFilterInputType!
            ) {
            vendorsConnection(
              first: $first,
              offset: $offset,
              isActive: true,
              filter: $filter
              ) {
              totalCount,
              vendors {
                vendorId: id,
                vendorName: name,
              }
            }
          }
        `;

        const { vendorSearch, pagingCountVendor } = this.state;

        const {
          vendorsConnection: {
            totalCount: totalCountVendor,
            vendors: vendorList
          }
        } = await graphQLClient.request(query, {
          first: pagingCountVendor,
          offset: pagingIndex * pagingCountVendor,
          filter: {
            name: { ilike: `%${vendorSearch}%` }
          }
        });

        this.setState({ totalCountVendor, vendorList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handleSubmitVendor(e) {
    e.preventDefault();

    this.setState({ isLoadingVendor: true });

    try {
      const { vendorId, vendorName } = this.state;

      const query = vendorId
        ? `
          mutation UpdateVendor($vendorId: ID!, $vendorName: String!) {
            updateVendor(id: $vendorId, name: $vendorName) { id }
          }
        `
        : `
          mutation CreateVendor($vendorName: String!) {
            createVendor(name: $vendorName) { id }
          }
        `;

      const errorList = [];
      if (Regex.ValidateString(vendorName))
        errorList.push('Nama tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        vendorId: parseInt(vendorId, 10),
        vendorName
      });

      await this.populateVendor();
      await this.populateBrand();

      this.handleClearVendor();

      ShowSuccess(`Berhasil ${vendorId ? 'update' : 'tambah'} vendor`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingVendor: false });
  }

  bindVendor(data) {
    this.setState({ ...data });
  }

  handleClearVendor() {
    this.setState({
      vendorId: '',
      vendorName: ''
    });
  }

  async handleDeleteVendor(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      try {
        const query = `
          mutation DeleteVendor($vendorId: ID!) {
            deleteVendor(id: $vendorId)
          }
        `;

        const { vendorId } = data;

        await graphQLClient.request(query, {
          vendorId
        });

        await this.populateVendor();

        this.handleClearVendor();

        ShowSuccess('Berhasil menghapus data');
        this.setState({ ...data });
      } catch (ex) {
        ShowError(HandleError(ex));
      }
    }
  }

  async handlePagingVendor(command) {
    this.setState({ isLoadingVendor: true });

    try {
      const { pagingCountVendor, totalCountVendor } = this.state;
      let { pagingIndexVendor } = this.state;

      pagingIndexVendor = handlePaging(
        command,
        totalCountVendor,
        pagingCountVendor,
        pagingIndexVendor
      );

      this.setState({
        pagingIndexVendor
      });

      await this.populateBrand(pagingIndexVendor);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingVendor: false });
  }

  async handleSearchVendor(e) {
    e.preventDefault();

    this.setState({ isLoadingVendor: true });

    try {
      await this.populateVendor();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingVendor: false });
  }

  // #endregion

  // #region Brand

  async populateBrand(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query BrandsConnection(
            $first: Int!,
            $offset: Int!,
            $filter: BrandFilterInputType!
            ) {
            brandsConnection(
              first: $first,
              offset: $offset,
              isActive: true,
              filter: $filter
              ) {
              totalCount,
              brands {
                id
                vendor {
                  id,
                  name
                },
                name
              }
            }
          }
        `;

        const { brandSearch, pagingCountBrand } = this.state;

        const {
          brandsConnection: { totalCount: totalCountBrand, brands }
        } = await graphQLClient.request(query, {
          first: pagingCountBrand,
          offset: pagingIndex * pagingCountBrand,
          filter: {
            name: { ilike: `%${brandSearch}%` }
          }
        });

        const brandList = brands.map(item => ({
          brandId: item.id,
          brandVendorId: item.vendor.id,
          brandVendor: item.vendor.name,
          brandName: item.name
        }));

        this.setState({ totalCountBrand, brandList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handleSubmitBrand(e) {
    e.preventDefault();

    this.setState({ isLoadingBrand: true });

    try {
      const { brandId, brandVendorId, brandName } = this.state;

      const query = brandId
        ? `
          mutation UpdateBrand($brandId: ID!, $brandVendorId: ID!, $brandName: String!) {
            updateBrand(id: $brandId, vendorId: $brandVendorId, name: $brandName) { id }
          }
        `
        : `
          mutation createBrand($brandVendorId: ID!, $brandName: String!) {
            createBrand(vendorId: $brandVendorId, name: $brandName) { id }
          }
        `;

      const errorList = [];

      if (Regex.ValidateString(brandName))
        errorList.push('Nama brand tidak boleh kosong');

      if (Regex.ValidateNumber(brandVendorId))
        errorList.push('Vendor tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        brandId: parseInt(brandId, 10),
        brandName,
        brandVendorId: parseInt(brandVendorId, 10)
      });

      await this.populateVendor();
      await this.populateBrand();

      this.handleClearBrand();

      ShowSuccess(`Berhasil ${brandId ? 'update' : 'tambah'} brand`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingBrand: false });
  }

  bindBrand(data) {
    this.setState({ ...data });
  }

  handleClearBrand() {
    this.setState({
      brandId: '',
      brandName: ''
    });
  }

  async handleDeleteBrand(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      this.setState({ isLoadingBrand: true });

      try {
        const query = `
          mutation DeleteBrand($brandId: ID!) {
            deleteBrand(id: $brandId) { id }
          }
        `;

        const { brandId } = data;

        await graphQLClient.request(query, {
          brandId
        });

        await this.populateBrand();

        this.handleClearBrand();

        ShowSuccess('Berhasil menghapus data');
        this.setState({ ...data });
      } catch (ex) {
        ShowError(HandleError(ex));
      }

      this.setState({ isLoadingBrand: false });
    }
  }

  async handlePagingBrand(command) {
    this.setState({ isLoadingBrand: true });

    try {
      const { pagingCountBrand, totalCountBrand } = this.state;
      let { pagingIndexBrand } = this.state;

      pagingIndexBrand = handlePaging(
        command,
        totalCountBrand,
        pagingCountBrand,
        pagingIndexBrand
      );

      this.setState({ pagingIndexBrand });

      await this.populateBrand(pagingIndexBrand);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingBrand: false });
  }

  async handleSearchBrand(e) {
    e.preventDefault();

    this.setState({ isLoadingBrand: true });

    try {
      await this.populateBrand();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoadingBrand: false });
  }

  // #endregion

  render() {
    const {
      // Base
      isLoadingVendor,
      totalCountVendor,
      pagingCountVendor,
      pagingIndexVendor,
      isLoadingBrand,
      totalCountBrand,
      pagingCountBrand,
      pagingIndexBrand,
      // ==========================================
      // State
      vendorList,
      brandList,
      vendorId,
      vendorName,
      vendorSearch,
      brandId,
      brandVendor,
      brandName,
      brandSearch
    } = this.state;

    return (
      <div className="columns is-desktop">
        <div className="column is-5-desktop flex flex-as-column flex-g-1">
          <VendorForm
            // Base
            isLoading={isLoadingVendor}
            // ==========================================
            // State
            vendorId={vendorId}
            vendorName={vendorName}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmitVendor}
            handleClear={this.handleClearVendor}
          />
          <VendorTable
            // Base
            isLoading={isLoadingVendor}
            totalCount={totalCountVendor}
            pagingCount={pagingCountVendor}
            pagingIndex={pagingIndexVendor}
            // ==========================================
            // State
            vendorSearch={vendorSearch}
            vendorList={vendorList}
            // ==========================================
            // Function
            bindVendor={this.bindVendor}
            handleChange={this.handleChange}
            handleSearch={this.handleSearchVendor}
            handleDelete={this.handleDeleteVendor}
            handlePaging={this.handlePagingVendor}
          />
        </div>
        <div className="column flex flex-as-column flex-g-1">
          <BrandForm
            // Base
            isLoading={isLoadingBrand}
            // ==========================================
            // State
            vendorList={vendorList}
            brandId={brandId}
            brandVendor={brandVendor}
            brandName={brandName}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleDropdownSearch={this.handleDropdownSearch}
            handleSubmit={this.handleSubmitBrand}
            handleClear={this.handleClearBrand}
          />
          <BrandTable
            // Base
            isLoading={isLoadingBrand}
            totalCount={totalCountBrand}
            pagingCount={pagingCountBrand}
            pagingIndex={pagingIndexBrand}
            // ==========================================
            // State
            brandSearch={brandSearch}
            brandList={brandList}
            // ==========================================
            // Function
            bindBrand={this.bindBrand}
            handleChange={this.handleChange}
            handleSearch={this.handleSearchBrand}
            handleDelete={this.handleDeleteBrand}
            handlePaging={this.handlePagingBrand}
          />
        </div>
      </div>
    );
  }
}

export default VendorBrand;
