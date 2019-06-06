/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/interactive-supports-focus */
import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Header extends Component {
  constructor() {
    super();

    this.state = {
      menuOpen: false
    };
  }

  toggleMenuOpen() {
    const { menuOpen } = this.state;

    this.setState({ menuOpen: !menuOpen });
  }

  render() {
    const { menuOpen } = this.state;
    const { routesProps } = this.props;

    const routes = routesProps.filter(x => x.showOnHeader);

    const handleLogout = () => {
      document.cookie = `login-state=0;expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
      document.cookie = `user-level=0;expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
      document.cookie = `jwt-token=0;expires=Thu, 01 Jan 1970 00:00:01 GMT;`;

      window.location.reload();
    };

    return (
      <nav
        className="navbar is-dark"
        role="navigation"
        aria-label="main navigation"
      >
        <div className="navbar-brand">
          <span className="navbar-item" href="https://bulma.io">
            <Link to="/">
              <img
                src="https://bulma.io/images/bulma-logo-white.png"
                alt="bulma logo"
                width="112"
                height="28"
              />
            </Link>
          </span>
          <span
            role="button"
            className={
              menuOpen
                ? 'navbar-burger burger is-active'
                : 'navbar-burger burger'
            }
            aria-label="menu"
            aria-expanded="false"
            data-target="navbar"
            onClick={() => this.toggleMenuOpen()}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </span>
        </div>

        <div className={menuOpen ? 'navbar-menu is-active' : 'navbar-menu'}>
          <div className="navbar-start">
            {routes
              // .filter(item => item.showOnHeader && item.level >= login)
              .map(item => (
                <Link
                  key={item.url}
                  className="navbar-item text-with-icon"
                  to={item.url}
                  onClick={() => this.toggleMenuOpen()}
                >
                  <i className={item.menuIcon} />
                  {item.name}
                </Link>
              ))}
          </div>

          <div className="navbar-end">
            <div className="navbar-item">
              <div className="buttons">
                <button
                  type="button"
                  className="button is-danger text-with-icon"
                  onClick={handleLogout}
                >
                  <i className="fal fa-sign-out" />
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  }
}

export default Header;
