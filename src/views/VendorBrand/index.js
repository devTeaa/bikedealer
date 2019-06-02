import React, { Component } from 'react';

import VendorForm from '../../components/Vendor/VendorForm';
import VendorTable from '../../components/Vendor/VendorTable';
import BrandForm from '../../components/Brand/BrandForm';
import BrandTable from '../../components/Brand/BrandTable';

import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';

import { arrayValueWhereInt } from '../../components/_prototype';

class VendorBrand extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      vendorList: [
        { vendorId: 1, vendorName: 'Yamaha' },
        { vendorId: 2, vendorName: 'Honda' }
      ],
      brandList: [
        {
          brandId: 1,
          brandVendor: 'Yamaha',
          brandVendorId: 1,
          brandName: 'Supra X'
        },
        {
          brandId: 2,
          brandVendor: 'Honda',
          brandVendorId: 2,
          brandName: 'Jupiter MX'
        }
      ],
      // ==========================================
      // Vendor State
      vendorId: '',
      vendorName: '',
      // ==========================================
      // Brand State
      brandId: '',
      brandVendor: '',
      brandVendorId: '',
      brandName: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);

    this.handleSubmitVendor = this.handleSubmitVendor.bind(this);
    this.bindVendor = this.bindVendor.bind(this);
    this.handleClearVendor = this.handleClearVendor.bind(this);
    this.handleDeleteVendor = this.handleDeleteVendor.bind(this);

    this.handleSubmitBrand = this.handleSubmitBrand.bind(this);
    this.bindBrand = this.bindBrand.bind(this);
    this.handleClearBrand = this.handleClearBrand.bind(this);
    this.handleDeleteBrand = this.handleDeleteBrand.bind(this);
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

  handleSubmitVendor(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const { vendorId, vendorName } = this.state;

      const errorList = [];
      if (Regex.ValidateString(vendorName))
        errorList.push('Nama tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      const vendorData = {
        id: vendorId,
        name: vendorName
      };

      console.log(vendorData);

      ShowSuccess(`Berhasil ${vendorId ? 'update' : 'tambah'} vendor`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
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
      ShowSuccess('Berhasil menghapus data');
      this.setState({ ...data });
    }
  }

  // #endregion

  // #region Brand

  handleSubmitBrand(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const { brandId, brandVendorId, brandName } = this.state;

      const errorList = [];

      if (Regex.ValidateString(brandName))
        errorList.push('Nama brand tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      const brandData = {
        id: brandId,
        vendor_id: brandVendorId,
        name: brandName
      };

      console.log(brandData);

      ShowSuccess(`Berhasil ${brandId ? 'update' : 'tambah'} brand`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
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
      ShowSuccess('Berhasil menghapus data');
      this.setState({ ...data });
    }
  }

  // #endregion

  render() {
    const {
      // Base
      isLoading,
      // ==========================================
      // State
      vendorList,
      brandList,
      vendorId,
      vendorName,
      brandId,
      brandVendor,
      brandName
    } = this.state;

    return (
      <div className="columns">
        <div className="column is-4 flex flex-as-column flex-g-1">
          <VendorForm
            // Base
            isLoading={isLoading}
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
            isLoading={isLoading}
            // ==========================================
            // State
            vendorList={vendorList}
            // ==========================================
            // Function
            bindVendor={this.bindVendor}
            handleDelete={this.handleDeleteVendor}
          />
        </div>
        <div className="column is-offset-1 flex flex-as-column flex-g-1">
          <BrandForm
            // Base
            isLoading={isLoading}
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
            isLoading={isLoading}
            // ==========================================
            // State
            brandList={brandList}
            // ==========================================
            // Function
            bindBrand={this.bindBrand}
            handleDelete={this.handleDeleteBrand}
          />
        </div>
      </div>
    );
  }
}

export default VendorBrand;
