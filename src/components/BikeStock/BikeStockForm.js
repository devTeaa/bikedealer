import React from 'react';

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
    bikeNoRangka,
    bikeNoMesin,
    bikeManufDate,
    bikeBpkpId,
    bikeWarna,
    bikeHargaBeli,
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
    .filter(x => x.brandVendorId === bikeStockVendorId)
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
        labelText="Nomor Plat"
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

      <HorizontalInput labelText="Nomor Rangka" htmlForText="bikeNoRangka">
        <input
          name="bikeNoRangka"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={bikeNoRangka}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No Mesin" htmlForText="bikeNoMesin">
        <input
          name="bikeNoMesin"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={bikeNoMesin}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Tahun Perakitan" htmlForText="bikeManufDate">
        <input
          name="bikeManufDate"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={bikeManufDate}
          onChange={handleChange}
        />
      </HorizontalInput>

      {bikeStockSourceId === '2' && (
        <HorizontalInput labelText="No BPKP" htmlForText="bikeBpkpId">
          <input
            name="bikeBpkpId"
            className="input"
            type="text"
            placeholder=""
            disabled={isLoading}
            value={bikeBpkpId}
            onChange={handleChange}
          />
        </HorizontalInput>
      )}

      <HorizontalInput labelText="Warna" htmlForText="bikeWarna">
        <input
          name="bikeWarna"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={bikeWarna}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Harga Beli" htmlForText="bikeHargaBeli">
        <input
          name="bikeHargaBeli"
          className="input"
          type="number"
          placeholder=""
          disabled={isLoading}
          value={bikeHargaBeli}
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
