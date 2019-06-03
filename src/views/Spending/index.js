import React, { Component } from 'react';
import moment from 'moment';
import numeral from 'numeral';

import SpendingForm from '../../components/Spending/SpendingForm';
import SpendingTable from '../../components/Spending/SpendingTable';

import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';

class Spending extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      // ==========================================
      // State
      spendingList: [
        {
          spendingId: 1,
          spendingDescription: 'Beli Aqua',
          spendingValue: 2000,
          spendingCreatedDate: moment().format('DD/MM/YYYY')
        },
        {
          spendingId: 2,
          spendingDescription: 'Ban Bocor',
          spendingValue: 3000,
          spendingCreatedDate: moment()
            .add(1, 'day')
            .format('DD/MM/YYYY')
        }
      ],
      spendingId: '',
      spendingDate: '',
      spendingDescription: '',
      spendingValue: ''
    };

    this.handleChange = this.handleChange.bind(this);

    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindSpending = this.bindSpending.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  // #region Vendor

  handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        spendingId,
        spendingDate,
        spendingDescription,
        spendingValue
      } = this.state;

      const errorList = [];
      if (Regex.ValidateString(spendingDescription))
        errorList.push('Deskripsi tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      const spendingData = {
        id: spendingId,
        date: moment(spendingDate, 'DD MMM YYYY').format('x'),
        description: spendingDescription,
        value: numeral(spendingValue).value()
      };

      console.log(spendingData);

      ShowSuccess(`Berhasil ${spendingId ? 'update' : 'tambah'} spending`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  bindSpending(data) {
    this.setState({ ...data });
  }

  handleClear() {
    this.setState({
      spendingId: '',
      spendingDescription: '',
      spendingValue: ''
    });
  }

  async handleDelete(data) {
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
      spendingList,
      spendingId,
      spendingDescription,
      spendingValue
    } = this.state;

    return (
      <div className="columns">
        <div className="column is-4">
          <SpendingForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            spendingId={spendingId}
            spendingDescription={spendingDescription}
            spendingValue={spendingValue}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmit}
            handleClear={this.handleClear}
          />
        </div>
        <div className="column is-offset-1">
          <SpendingTable
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            spendingList={spendingList}
            // ==========================================
            // Function
            bindSpending={this.bindSpending}
            handleDelete={this.handleDelete}
          />
        </div>
      </div>
    );
  }
}

export default Spending;
