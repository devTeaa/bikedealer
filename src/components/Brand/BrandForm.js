import React from 'react';

import DropdownSearch from '../DropdownSearch';
import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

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
      <HorizontalInput labelText="Brand Vendor" htmlForText="brandVendor">
        <DropdownSearch
          options={dropdownVendorList}
          stateName="brandVendorId"
          stateValue={brandVendor}
          handleChangeProps={handleDropdownSearch}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Brand" htmlForText="brandName">
        <input
          name="brandName"
          className="input"
          type="text"
          placeholder="Nama Brand"
          value={brandName}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={brandId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default BrandForm;
