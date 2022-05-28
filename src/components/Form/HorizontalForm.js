import React from 'react';

const HorizontalInput = props => {
  const { labelText, htmlForText, children, withAddOn, isFull = false } = props;

  return (
    <div
      className={
        isFull ? 'field is-horizontal flex-el-1' : 'field is-horizontal'
      }
    >
      <div className="field-label is-normal">
        <label htmlFor={htmlForText} className="label whitespace-nowrap">
          {labelText}
        </label>
      </div>

      <div className="field-body">
        <div className={withAddOn ? 'field has-addons' : 'field'}>
          <div className="control">{children}</div>
          {withAddOn ? (
            <div className="control">
              <span className="button is-static">{withAddOn}</span>
            </div>
          ) : (
            <React.Fragment />
          )}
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
                isLoading
                  ? 'button is-primary is-loading text-with-icon'
                  : 'button is-primary text-with-icon'
              }
              onClick={handleSubmit}
            >
              <i className="fal fa-check" />
              {stateId ? 'Update' : 'Submit'}
            </button>
            <button
              type="button"
              className={
                stateId ? 'button text-with-icon' : 'none text-with-icon'
              }
              onClick={handleClear}
            >
              <i className="fal fa-undo-alt" />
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
