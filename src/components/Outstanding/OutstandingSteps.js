import React from 'react';

import 'bulma-extensions/bulma-steps/dist/css/bulma-steps.min.css';
import 'bulma-extensions/bulma-steps/dist/js/bulma-steps';

const OutstandingSteps = props => {
  const stepsList = [
    {
      name: 'Pilih Pelanggan',
      icon: 'fa fa-user'
    },
    {
      name: 'Pilih Kendaraan',
      icon: 'fa fa-motorcycle'
    },
    {
      name: 'Konfirmasi',
      icon: 'fa fa-receipt'
    }
  ];

  const { stepActive } = props;

  return (
    <ul className="steps is-large">
      {stepsList.map((item, index) => (
        <li
          key={item.name}
          className={
            index <= stepActive ? 'step-item is-completed' : 'step-item'
          }
        >
          <div className="step-marker">
            <span className="icon">
              <i className={item.icon} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default OutstandingSteps;
