import React from 'react';
// import numeral from 'numeral';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';
import DropdownSearch from '../DropdownSearch';

const PawnBikeStockForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    pawnId,
    pawnVendor,
    pawnBrand,
    pawnPlateNumber,
    pawnNoRangka,
    pawnNoMesin,
    pawnManufDate,
    // pawnOTR,
    pawnDuration,
    pawnAngsuran,
    pawnDueDate,
    pawnInitialPayment,
    dropdownVendorList,
    dropdownBrandList,
    // ==========================================
    // Functions
    handleChange,
    handleDropdownSearch,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Vendor" htmlForText="bikeStockVendor">
        <DropdownSearch
          options={dropdownVendorList}
          stateName="pawnVendorId"
          stateValue={pawnVendor}
          handleChangeProps={handleDropdownSearch}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Brand" htmlForText="bikeStockBrand">
        <DropdownSearch
          options={dropdownBrandList}
          stateName="pawnBrandId"
          stateValue={pawnBrand}
          handleChangeProps={handleDropdownSearch}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Nomor Plat" htmlForText="pawnPlateNumber">
        <input
          name="pawnPlateNumber"
          className="input"
          type="text"
          placeholder="BP 1234 WA"
          disabled={isLoading}
          value={pawnPlateNumber}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Nomor Rangka" htmlForText="pawnNoRangka">
        <input
          name="pawnNoRangka"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={pawnNoRangka}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="No Mesin" htmlForText="pawnNoMesin">
        <input
          name="pawnNoMesin"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={pawnNoMesin}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Tahun Perakitan" htmlForText="pawnManufDate">
        <input
          name="pawnManufDate"
          className="input"
          type="text"
          placeholder=""
          disabled={isLoading}
          value={pawnManufDate}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Masa durasi"
        htmlForText="pawnDuration"
        withAddOn="bulan"
      >
        <input
          name="pawnDuration"
          className="input"
          type="text"
          disabled={isLoading}
          value={pawnDuration}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Angsuran"
        htmlForText="pawnAngsuran"
        withAddOn="per bulan"
      >
        <input
          name="pawnAngsuran"
          className="input"
          type="text"
          value={pawnAngsuran || 0}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Uang muka" htmlForText="pawnInitialPayment">
        <input
          name="pawnInitialPayment"
          className="input"
          type="text"
          value={pawnInitialPayment}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput
        labelText="Tanggal jatuh tempo"
        htmlForText="pawnDueDate"
      >
        <input
          name="pawnDueDate"
          className="input"
          type="text"
          disabled={isLoading}
          value={pawnDueDate}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={pawnId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default PawnBikeStockForm;
