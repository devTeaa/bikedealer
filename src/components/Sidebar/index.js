import React from 'react';
import { Link } from 'react-router-dom';
import { getCookie } from '../_prototype';

const SideBar = props => {
  const { routesProps } = props;
  const loginState = getCookie('login-state');

  const menuLabels = ['Master', 'Transaction'];

  return (
    <aside className="menu p-t-2 column is-one-fifth">
      {menuLabels.map(menu => (
        <React.Fragment key={menu}>
          <p className="menu-label">{menu}</p>
          <ul className="menu-list">
            {routesProps
              .filter(x => x.menuLabel === menu)
              .filter(x => x.level >= parseInt(loginState, 10))
              .map(item => (
                <li key={item.url}>
                  <Link to={item.url} className="text-with-icon">
                    <i className={item.menuIcon} />
                    {item.name}
                  </Link>
                </li>
              ))}
          </ul>
        </React.Fragment>
      ))}
    </aside>
  );
};

export default SideBar;
