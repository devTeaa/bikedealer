import React, { Component } from 'react';

import SpendingForm from '../../components/Spending/SpendingForm';
import SpendingTable from '../../components/Spending/SpendingTable';

class Spending extends Component {
  constructor() {
    super();

    this.state = {
      spendingDescription: '',
      spendingValue: ''
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    const { spendingDescription, spendingValue } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <SpendingForm
            // State
            spendingDescription={spendingDescription}
            spendingValue={spendingValue}
            // ==========================================
            // Function
            handleChange={this.handleChange}
          />
        </div>
        <div className="column is-offset-1">
          <SpendingTable />
        </div>
      </div>
    );
  }
}

export default Spending;
