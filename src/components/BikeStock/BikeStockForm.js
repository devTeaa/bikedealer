import React from 'react';
import numeral from 'numeral';

import DropdownSearch from '../DropdownSearch';
import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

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
      <HorizontalInput labelText="Vendor" htmlForText="bikeStockVendor">
        <DropdownSearch
          options={dropdownVendorList}
          stateName="bikeStockVendorId"
          stateValue={bikeStockVendor}
          handleChangeProps={handleDropdownSearch}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Brand" htmlForText="bikeStockBrand">
        <DropdownSearch
          options={dropdownBrandList}
          stateName="bikeStockBrandId"
          stateValue={bikeStockBrand}
          handleChangeProps={handleDropdownSearch}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Jenis Stock" htmlForText="bikeStockSource">
        <span className="select">
          <select
            name="bikeStockSourceId"
            value={bikeStockSourceId}
            onChange={handleChange}
          >
            <option value="">Silakan Pilih</option>
            {sourceList.map(item => (
              <option key={item.sourceId} value={item.sourceId}>
                {item.sourceName}
              </option>
            ))}
          </select>
        </span>
      </HorizontalInput>

      <HorizontalInput
        labelText="Nilai Jual"
        htmlForText="bikeStockPlateNumber"
      >
        <input
          name="bikeStockPlateNumber"
          className="input"
          type="text"
          placeholder="BP 1234 WA"
          disabled={isLoading}
          value={bikeStockPlateNumber}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Nilai Jual" htmlForText="bikeStockBuy">
        <input
          name="bikeStockBuy"
          className="input"
          type="text"
          placeholder="Rupiah"
          disabled={isLoading}
          value={bikeStockBuy ? numeral(bikeStockBuy).format('0,0') : ''}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Nilai Jual" htmlForText="bikeStockSell">
        <input
          name="bikeStockSell"
          className="input"
          type="text"
          placeholder="Rupiah"
          disabled={isLoading}
          value={bikeStockSell ? numeral(bikeStockSell).format('0,0') : ''}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={bikeStockId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default BikeStockForm;
