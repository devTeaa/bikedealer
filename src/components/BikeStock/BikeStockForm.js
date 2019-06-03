import React from 'react';
import numeral from 'numeral';

import DropdownSearch from '../DropdownSearch';

const BikeStockForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    vendorList,
    brandList,
    sourceList,
    bikeStockId,
    bikeStockSourceId,
    bikeStockVendorId,
    bikeStockVendor,
    bikeStockBrand,
    bikeStockPlateNumber,
    bikeStockBuy,
    bikeStockSell,
    // ==========================================
    // Function
    handleChange,
    handleDropdownSearch,
    handleSubmit,
    handleClear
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
          <label htmlFor="bikeStockBrand" className="label">
            Jenis Stock
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <span className="select">
                <select
                  name="bikeStockSourceId"
                  value={bikeStockSourceId}
                  onChange={handleChange}
                >
                  {sourceList.map(item => (
                    <option key={item.sourceId} value={item.sourceId}>
                      {item.sourceName}
                    </option>
                  ))}
                </select>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="bikeStockPlateNumber" className="label">
            Nomor Plat
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="bikeStockPlateNumber"
                className="input"
                type="text"
                placeholder="BP 1234 WA"
                disabled={isLoading}
                value={bikeStockPlateNumber}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="bikeStockSell" className="label">
            Nilai Beli
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="bikeStockBuy"
                className="input"
                type="text"
                placeholder="Rupiah"
                disabled={isLoading}
                value={bikeStockBuy ? numeral(bikeStockBuy).format('0,0') : ''}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="bikeStockSell" className="label">
            Nilai Jual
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
                value={
                  bikeStockSell ? numeral(bikeStockSell).format('0,0') : ''
                }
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
                {bikeStockId ? 'Update' : 'Submit'}
              </button>
              <button
                type="button"
                className={bikeStockId ? 'button' : 'none'}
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

export default BikeStockForm;
