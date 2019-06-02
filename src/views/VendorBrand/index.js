import React, { Component } from 'react';

import VendorForm from '../../components/Vendor/VendorForm';
import VendorTable from '../../components/Vendor/VendorTable';
import BrandForm from '../../components/Brand/BrandForm';
import BrandTable from '../../components/Brand/BrandTable';

class VendorBrand extends Component {
  constructor() {
    super();

    this.state = {
      // State
      vendorList: [
        { id: 1, name: 'Honda', value: 'Honda' },
        { id: 2, name: 'Yamaha', value: 'Yamaha' },
        { id: 3, name: 'Kawasaki', value: 'Kawasaki' }
      ],
      // ==========================================
      // Vendor State
      vendorName: '',
      // ==========================================
      // Brand State
      selectedVendor: '',
      brandName: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleDropdownSearch = this.handleDropdownSearch.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleDropdownSearch(e) {
    this.setState({ [e.dataset.name]: e.dataset.value });
  }

  render() {
    const { vendorList, vendorName, selectedVendor, brandName } = this.state;

    return (
      <div className="columns">
        <div className="column is-4 flex flex-as-column flex-g-1">
          <VendorForm
            // State
            vendorName={vendorName}
            // ==========================================
            handleChange={this.handleChange}
          />
          <VendorTable />
        </div>
        <div className="column is-offset-1 flex flex-as-column flex-g-1">
          <BrandForm
            // State
            vendorList={vendorList}
            selectedVendor={selectedVendor}
            brandName={brandName}
            // ==========================================
            handleChange={this.handleChange}
            handleDropdownSearch={this.handleDropdownSearch}
          />
          <BrandTable />
        </div>
      </div>
    );
  }
}

export default VendorBrand;
