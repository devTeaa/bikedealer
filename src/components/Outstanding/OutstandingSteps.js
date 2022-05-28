import React from 'react';

import 'bulma-extensions/bulma-steps/dist/css/bulma-steps.min.css';
import 'bulma-extensions/bulma-steps/dist/js/bulma-steps';
import { getCookie } from '../_prototype';

const OutstandingSteps = props => {
  const stepsList = [
    {
      name: 'Pilih Pelanggan',
      icon: 'fal fa-user fa-xs'
    },
    {
      name: 'Pilih Kendaraan',
      icon: 'fal fa-motorcycle fa-xs'
    },
    {
      name: 'Konfirmasi',
      icon: 'fal fa-receipt fa-xs'
    }
  ];

  const {
    // Base
    isLoading,
    stepActive,
    // ==========================================
    // State
    outstandingId,
    // ==========================================
    // Function
    handlePrevStep,
    handleNextStep,
    handleSubmit
  } = props;

  const disableEdit =
    parseInt(getCookie('login-state'), 10) !== 1 && outstandingId;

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

        {stepActive === 2 && !disableEdit ? (
          <button
            type="button"
            disabled={isLoading}
            className={
              isLoading === 2
                ? 'button is-primary text-with-icon m-l-auto is-loading'
                : 'button is-primary text-with-icon m-l-auto'
            }
            onClick={() => handleSubmit()}
          >
            <i className="fal fa-check" />
            {outstandingId ? 'Update' : 'Submit'}
          </button>
        ) : (
          <React.Fragment />
        )}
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
