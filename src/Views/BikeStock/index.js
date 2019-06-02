import React, { Component } from 'react';

import BikeStockForm from '../../components/BikeStock/BikeStockForm';
import BikeStockTable from '../../components/BikeStock/BikeStockTable';

class BikeStock extends Component {
  constructor() {
    super();

    this.state = {
      selectedVendor: '',
      bikeStockBrand: '',
      bikeStockValue: ''
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    const { selectedVendor, bikeStockBrand, bikeStockValue } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <BikeStockForm
            // State
            selectedVendor={selectedVendor}
            bikeStockBrand={bikeStockBrand}
            bikeStockValue={bikeStockValue}
            // ==========================================
            // Function
            handleChange={this.handleChange}
          />
        </div>
        <div className="column is-offset-1">
          <BikeStockTable />
        </div>
      </div>
    );
  }
}

export default BikeStock;
