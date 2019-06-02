import React from 'react';

const BikeStockForm = props => {
  const {
    selectedVendor,
    bikeStockBrand,
    bikeStockValue,
    handleChange
  } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="selectedVendor" className="label">
            Vendor
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <div className="select is-fullwidth">
                <select
                  name="selectedVendor"
                  value={selectedVendor}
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
          <label htmlFor="bikeStockBrand" className="label">
            Brand
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <div className="select is-fullwidth">
                <select
                  name="bikeStockBrand"
                  value={bikeStockBrand}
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
          <label htmlFor="bikeStockValue" className="label">
            Value
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="bikeStockValue"
                className="input"
                type="text"
                placeholder="Rupiah"
                value={bikeStockValue}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default BikeStockForm;
