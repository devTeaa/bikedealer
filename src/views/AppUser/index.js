import React, { Component } from 'react';
import pbkdf2 from 'pbkdf2';

import AppUserTable from '../../components/AppUser/AppUserTable';
import AppUserForm from '../../components/AppUser/AppUserForm';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { ValidationError, HandleError } from '../../components/Error';
import * as Regex from '../../components/Regex';
import { handlePaging } from '../../components/Table/TableFootPaging';

class AppUser extends Component {
  constructor() {
    super();

    this.state = {
      // Base
      isLoading: false,
      pagingIndex: 0,
      pagingCount: 10,
      totalCount: 0,
      // ==========================================
      // State
      appUserId: 0,
      appUserUsername: '',
      appUserPassword: '',
      appUserLevel: '',
      appUserList: []
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.bindAppUser = this.bindAppUser.bind(this);
    this.handleClear = this.handleClear.bind(this);
    this.handleDelete = this.handleDelete.bind(this);

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populateUser();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populateUser(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const query = `
          query UsersConnection($first: Int!, $offset: Int!) {
            usersConnection(first: $first, offset: $offset, isActive: true) {
              totalCount,
              users {
                appUserId: id,
                appUserUsername: username,
                appUserLevel: level
              }
            }
          }
        `;

        const { pagingCount } = this.state;

        const {
          usersConnection: { totalCount, users: appUserList }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingIndex * pagingCount
        });

        this.setState({ totalCount, appUserList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSubmit(e) {
    e.preventDefault();

    this.setState({ isLoading: true });

    try {
      const {
        appUserId,
        appUserUsername,
        appUserPassword,
        appUserLevel
      } = this.state;

      const query = appUserId
        ? `
          mutation UpdateUser($appUserId: ID!, $appUserUsername: String!, $appUserPassword: String!, $appUserLevel: Int!) {
            updateUser(id: $appUserId, username: $appUserUsername, password: $appUserPassword, level: $appUserLevel) { id }
          }
        `
        : `
          mutation CreateUser($appUserUsername: String!, $appUserPassword: String!, $appUserLevel: Int!) {
            createUser(username: $appUserUsername, password: $appUserPassword, level: $appUserLevel) { id }
          }
        `;

      const errorList = [];
      if (Regex.ValidateString(appUserUsername))
        errorList.push('Username tidak boleh kosong');

      if (Regex.ValidateString(appUserPassword))
        errorList.push('Password tidak boleh kosong');

      if (Regex.ValidateNumber(appUserLevel))
        errorList.push('Level tidak boleh kosong');

      if (errorList.length > 0) throw new ValidationError(errorList);

      await graphQLClient.request(query, {
        appUserId: parseInt(appUserId, 10),
        appUserUsername,
        appUserPassword: pbkdf2
          .pbkdf2Sync(appUserPassword, 'salt', 23, 511, 'sha512')
          .toString('hex'),
        appUserLevel: parseInt(appUserLevel, 10)
      });

      await this.populateUser();

      this.handleClear();

      ShowSuccess(`Berhasil ${appUserId ? 'update' : 'tambah'} user`);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  bindAppUser(data) {
    this.setState({ ...data });
  }

  handleClear() {
    this.setState({
      appUserId: '',
      appUserUsername: '',
      appUserPassword: '',
      appUserLevel: ''
    });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      this.setState({ isLoading: true });

      try {
        const query = `
        mutation DeleteUser($appUserId: ID!) {
          deleteUser(id: $appUserId) { id }
        }
      `;

        const { appUserId } = data;

        await graphQLClient.request(query, {
          appUserId
        });

        this.populateUser();

        this.handleClear();

        ShowSuccess('Berhasil menghapus data');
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

      // await this.populateCustomers(pagingIndex);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      isLoading,
      totalCount,
      pagingCount,
      pagingIndex,
      // ==========================================
      appUserId,
      appUserUsername,
      appUserPassword,
      appUserLevel,
      appUserList
    } = this.state;

    return (
      <div className="columns is-desktop">
        <div className="column is-4-desktop">
          <AppUserForm
            // Base
            isLoading={isLoading}
            // ==========================================
            // State
            appUserId={appUserId}
            appUserUsername={appUserUsername}
            appUserPassword={appUserPassword}
            appUserLevel={appUserLevel}
            // ==========================================
            // Function
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmit}
            handleClear={this.handleClear}
            handleDelete={this.handleDelete}
          />
        </div>
        <div className="column is-offset-1-desktop">
          <AppUserTable
            // Base
            isLoading={isLoading}
            totalCount={totalCount}
            pagingIndex={pagingIndex}
            pagingCount={pagingCount}
            // ==========================================
            // State
            appUserList={appUserList}
            // ==========================================
            // Function
            bindAppUser={this.bindAppUser}
            handleDelete={this.handleDelete}
            handlePaging={this.handlePaging}
          />
        </div>
      </div>
    );
  }
}

export default AppUser;
