import React, { Component } from 'react';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

class Login extends Component {
  constructor() {
    super();

    this.state = {
      isLoading: false,
      username: '',
      password: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  async handleSubmit(e) {
    e.preventDefault();

    try {
      const { username, password } = this.state;

      // const hashedPassword = pbkdf2
      //   .pbkdf2Sync(password, 'salt', 23, 511, 'sha512')
      //   .toString('hex');

      const loginData = {
        username,
        password
      };

      // const query = `
      //   query UsersConnection($first: Int!, $offset: Int!) {
      //     usersConnection(first: $first, offset: $offset, isActive: true) {

      //     }
      //   }
      // `

      // 10 days
      // 60 * 60 * 24 * 7 * 10
      const cookieDuration = 60 * 60 * 24 * 7 * 30;

      if (
        loginData.username === 'admin' &&
        loginData.password === 'adminkita'
      ) {
        document.cookie = `login-state=1;max-age=${cookieDuration};path=/`;
        document.cookie = `user-level=1;max-age=${cookieDuration};path=/`;
        document.cookie = `jwt-token=1;max-age=${cookieDuration};path=/`;
      } else if (
        loginData.username === 'staff' &&
        loginData.password === 'stafftoko'
      ) {
        document.cookie = `login-state=2;max-age=${cookieDuration};path=/`;
        document.cookie = `user-level=2;max-age=${cookieDuration};path=/`;
        document.cookie = `jwt-token=2;max-age=${cookieDuration};path=/`;
      }

      window.location.reload();
    } catch (ex) {
      ShowError(HandleError(ex));
    }
  }

  render() {
    const { isLoading, username, password } = this.state;

    return (
      <div className="hero is-fullheight">
        <div className="hero-body">
          <div className="container has-text-centered">
            <div className="column is-4 is-offset-4">
              <h2 className="title">Login</h2>
              <form>
                <div className="field">
                  <div className="control">
                    <input
                      className="input"
                      name="username"
                      type="username"
                      placeholder="Username..."
                      onChange={this.handleChange}
                      value={username}
                    />
                  </div>
                </div>
                <div className="field">
                  <div className="control">
                    <input
                      className="input"
                      name="password"
                      type="password"
                      placeholder="Password..."
                      onChange={this.handleChange}
                      value={password}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className={
                    isLoading
                      ? 'button is-info is-block is-fullwidth is-loading'
                      : 'button is-info is-block is-fullwidth'
                  }
                  disabled={isLoading}
                  onClick={this.handleSubmit}
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
