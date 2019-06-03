import React from 'react';

import DropdownSearch from '../DropdownSearch';

const BikeStockForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    vendorList,
    brandList,
    bikeStockVendorId,
    bikeStockVendor,
    bikeStockBrand,
    bikeStockSell,
    // ==========================================
    // Function
    handleChange,
    handleDropdownSearch
  } = props;

  const dropdownVendorList = vendorList.map(item => ({
    name: item.vendorName,
    value: item.vendorId
  }));

  const dropdownBrandList = brandList
    .filter(x => x.vendorId === parseInt(bikeStockVendorId, 10))
    .map(item => ({
      name: item.brandName,
      value: item.brandId
    }));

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
              <DropdownSearch
                options={dropdownVendorList}
                stateName="bikeStockVendorId"
                stateValue={bikeStockVendor}
                handleChangeProps={handleDropdownSearch}
              />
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
              <DropdownSearch
                options={dropdownBrandList}
                stateName="bikeStockBrandId"
                stateValue={bikeStockBrand}
                handleChangeProps={handleDropdownSearch}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="bikeStockSell" className="label">
            Value
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="bikeStockSell"
                className="input"
                type="text"
                placeholder="Rupiah"
                disabled={isLoading}
                value={bikeStockSell}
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
