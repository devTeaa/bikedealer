import React from 'react';

const VendorForm = props => {
  const { vendorName, handleChange } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="vendorName" className="label">
            Vendor
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="vendorName"
                className="input"
                type="text"
                placeholder="Nama Vendor"
                value={vendorName}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default VendorForm;
