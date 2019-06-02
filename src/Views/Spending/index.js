import React, { Component } from 'react';
import SpendingForm from '../../components/Spending/SpendingForm';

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
        <div className="column is-offset-1" />
      </div>
    );
  }
}

export default Spending;
