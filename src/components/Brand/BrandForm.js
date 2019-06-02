import React from 'react';
import DropdownSearch from '../DropdownSearch';

const BrandForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    vendorList,
    brandId,
    brandVendor,
    brandName,
    // ==========================================
    // State
    handleChange,
    handleDropdownSearch,
    handleSubmit,
    handleClear
  } = props;

  const dropdownVendorList = vendorList.map(item => ({
    name: item.vendorName,
    value: item.vendorId
  }));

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
                options={dropdownVendorList}
                stateName="brandVendorId"
                stateValue={brandVendor}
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
                {brandId ? 'Update' : 'Submit'}
              </button>
              <button
                type="button"
                className={brandId ? 'button' : 'none'}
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

export default BrandForm;
