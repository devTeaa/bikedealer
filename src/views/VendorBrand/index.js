import React, { Component } from 'react';

import VendorForm from '../../components/Vendor/VendorForm';
import VendorTable from '../../components/Vendor/VendorTable';
import BrandForm from '../../components/Brand/BrandForm';
import BrandTable from '../../components/Brand/BrandTable';

class VendorBrand extends Component {
  constructor() {
    super();

    this.state = {
      vendorName: ''
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    const { vendorName } = this.state;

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
            vendorName={vendorName}
            // ==========================================
            handleChange={this.handleChange}
          />
          <BrandTable />
        </div>
      </div>
    );
  }
}

export default VendorBrand;
