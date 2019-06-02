import React from 'react';
import DropdownSearch from '../DropdownSearch';

const BrandForm = props => {
  const {
    vendorList,
    selectedVendor,
    brandName,
    handleChange,
    handleDropdownSearch
  } = props;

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
              <DropdownSearch
                options={vendorList}
                stateName="selectedVendor"
                stateValue={selectedVendor}
                handleChangeProps={handleDropdownSearch}
              />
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
