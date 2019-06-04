import React from 'react';
import { Link } from 'react-router-dom';

const Header = props => {
  const { routesProps } = props;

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
          className="navbar-burger burger"
          aria-label="menu"
          aria-expanded="false"
          data-target="navbar"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </span>
      </div>

      <div id="navbar" className="navbar-menu">
        <div className="navbar-start">
          {routes
            // .filter(item => item.showOnHeader && item.level >= login)
            .map(item => (
              <Link key={item.url} className="navbar-item" to={item.url}>
                {item.name}
              </Link>
            ))}
        </div>

        <div className="navbar-end">
          <div className="navbar-item">
            <div className="buttons">
              <button
                type="button"
                className="button is-danger"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
