import React, { Component } from 'react';
import moment from 'moment';
import numeral from 'numeral';

import graphQLClient from '../../config';
import SpendingForm from '../../components/Spending/SpendingForm';
import SpendingTable from '../../components/Spending/SpendingTable';

import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import { handlePaging } from '../../components/Table/TableFootPaging';

class Spending extends Component {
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
      spendingList: [],
      spendingId: 0,
      spendingDate: '',
      spendingDescription: '',
      spendingValue: ''
    };

    this.handleChange = this.handleChange.bind(this);

    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindSpending = this.bindSpending.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateSpending();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateSpending(pagingIndex = 0) {
    const query = `
      query SpendingsConnection($first: Int!, $offset: Int!) {
        spendingsConnection(first: $first, offset: $offset, isActive: true) {
          totalCount,
          spendings {
            spendingId: id,
            spendingDate: date,
            spendingDescription: description,
            spendingValue: value
          }
        }
      }
    `;

    const { pagingCount } = this.state;

    const {
      spendingsConnection: { totalCount, spendings: spendingList }
    } = await graphQLClient.request(query, {
      first: pagingCount,
      offset: pagingIndex * pagingCount
    });

    this.setState({ totalCount, spendingList });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        spendingId,
        spendingDate,
        spendingDescription,
        spendingValue
      } = this.state;

      const query = spendingId
        ? `
          mutation UpdateSpending($spendingId: ID!, $spendingDate: String!, $spendingDescription: String!, $spendingValue: Int!) {
            updateSpending(id: $spendingId, date: $spendingDate, description: $spendingDescription, value: $spendingValue) { id }
          }
        `
        : `
          mutation CreateSpending($spendingDate: String!, $spendingDescription: String!, $spendingValue: Int!) {
            createSpending(date: $spendingDate, description: $spendingDescription, value: $spendingValue) { id }
          }
        `;

      const errorList = [];

      if (Regex.ValidateString(spendingDate))
        errorList.push('Tanggal tidak boleh kosong');

      if (Regex.ValidateString(spendingDescription))
        errorList.push('Deskripsi tidak boleh kosong');

      if (Regex.ValidateNumber(spendingValue))
        errorList.push('Nilai pengeluaran tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        spendingId: parseInt(spendingId, 10),
        spendingDate: moment(spendingDate, 'DD MMM YYYY').format('x'),
        spendingDescription,
        spendingValue: numeral(spendingValue).value()
      });

      await this.populateSpending();

      this.handleClear();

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
      try {
        const query = `
         mutation DeleteSpending($spendingId: ID!) {
            deleteSpending(id: $spendingId) { id }
          }
        `;

        const { spendingId } = data;

        await graphQLClient.request(query, {
          spendingId
        });

        await this.populateSpending();

        this.handleClear();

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
      totalCount,
      pagingCount,
      pagingIndex,
      // ==========================================
      // State
      spendingList,
      spendingId,
      spendingDescription,
      spendingValue
    } = this.state;

    return (
      <div className="columns is-desktop">
        <div className="column is-4-desktop">
          <SpendingForm
            // Base
            isLoading={isLoading}
            totalCount={totalCount}
            pagingCount={pagingCount}
            pagingIndex={pagingIndex}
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
        <div className="column is-offset-1-desktop">
          <SpendingTable
            // Base
            isLoading={isLoading}
            totalCount={totalCount}
            pagingCount={pagingCount}
            pagingIndex={pagingIndex}
            // ==========================================
            // State
            spendingList={spendingList}
            // ==========================================
            // Function
            bindSpending={this.bindSpending}
            handleDelete={this.handleDelete}
            handlePaging={this.handlePaging}
          />
        </div>
      </div>
    );
  }
}

export default Spending;
