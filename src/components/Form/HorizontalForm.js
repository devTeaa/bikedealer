import React from 'react';

const HorizontalInput = props => {
  const { labelText, htmlForText, children } = props;

  return (
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label htmlFor={htmlForText} className="label">
          {labelText}
        </label>
      </div>

      <div className="field-body">
        <div className="field">
          <div className="control">{children}</div>
        </div>
      </div>
    </div>
  );
};

const HorizontalButton = props => {
  const { isLoading, stateId, handleSubmit, handleClear } = props;

  return (
    <div className="field is-horizontal">
      <div className="field-label" />
      <div className="field-body">
        <div className="field">
          <div className="flex flex-g-1">
            <button
              type="submit"
              disabled={isLoading}
              className={
                isLoading ? 'button is-primary is-loading' : 'button is-primary'
              }
              onClick={handleSubmit}
            >
              {stateId ? 'Update' : 'Submit'}
            </button>
            <button
              type="button"
              className={stateId ? 'button' : 'none'}
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalInput;
export { HorizontalButton };
