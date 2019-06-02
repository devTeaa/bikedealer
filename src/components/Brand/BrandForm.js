import React from 'react';

const BrandForm = props => {
  const { brandVendor, brandName, handleChange } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="brandVendor" className="label">
            Brand Vendor
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <div className="select is-is-fullwidth">
                <select
                  name="brandVendor"
                  value={brandVendor}
                  onChange={handleChange}
                >
                  <option value="-">Select Dropdown</option>
                  <option value="1">With options</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="brandName" className="label">
            Brand
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="brandName"
                className="input"
                type="text"
                placeholder="Nama Brand"
                value={brandName}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default BrandForm;
