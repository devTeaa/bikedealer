import React from 'react';

const VendorForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    vendorId,
    vendorName,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="vendorName" className="label">
            Nama Vendor
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="vendorName"
                className={isLoading ? 'input is-loading' : 'input'}
                type="text"
                placeholder="Nama Vendor"
                value={vendorName}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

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
                    ? 'button is-primary is-loading'
                    : 'button is-primary'
                }
                onClick={handleSubmit}
              >
                {vendorId ? 'Update' : 'Submit'}
              </button>
              <button
                type="button"
                className={vendorId ? 'button' : 'none'}
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default VendorForm;
