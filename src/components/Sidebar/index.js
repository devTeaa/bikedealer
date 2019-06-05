import React from 'react';
import { Link } from 'react-router-dom';

const SideBar = props => {
  const { routesProps } = props;

  const menuLabels = ['Master', 'Transaction'];

  return (
    <aside className="menu is-dark">
      {menuLabels.map(menu => (
        <React.Fragment key={menu}>
          <p className="menu-label">{menu}</p>
          <ul className="menu-list">
            {routesProps
              .filter(x => x.menuLabel === menu)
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
