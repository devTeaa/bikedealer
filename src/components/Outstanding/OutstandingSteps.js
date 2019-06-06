import React from 'react';

import 'bulma-extensions/bulma-steps/dist/css/bulma-steps.min.css';
import 'bulma-extensions/bulma-steps/dist/js/bulma-steps';

const OutstandingSteps = props => {
  const stepsList = [
    {
      name: 'Pilih Pelanggan',
      icon: 'fal fa-user'
    },
    {
      name: 'Pilih Kendaraan',
      icon: 'fal fa-motorcycle'
    },
    {
      name: 'Konfirmasi',
      icon: 'fal fa-receipt'
    }
  ];

  const { stepActive, handlePrevStep, handleNextStep } = props;

  return (
    <div className="flex flex-as-column flex-g-1 m-b-1">
      <div className="flex">
        <button
          type="button"
          className={stepActive > 0 ? 'button text-with-icon' : 'none'}
          onClick={() => handlePrevStep()}
        >
          <i className="fal fa-arrow-left" />
          Kembali
        </button>

        <button
          type="button"
          className={
            stepActive < 2
              ? 'button is-success text-with-icon m-l-auto'
              : 'none'
          }
          onClick={() => handleNextStep()}
        >
          <i className="fal fa-arrow-right" />
          Selanjutnya
        </button>
      </div>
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
    </div>
  );
};

export default OutstandingSteps;
