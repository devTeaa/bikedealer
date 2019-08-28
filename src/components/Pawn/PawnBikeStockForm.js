import React from 'react';
import numeral from 'numeral';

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
    pawnValue,
    pawnDuration,
    pawnInterest,
    pawnDueDate,
    dropdownVendorList,
    dropdownBrandList,
    // ==========================================
    // Functions
    handleChange,
    handleDropdownSearch,
    handleSubmit,
    handleClear
  } = props;

  const pawnPayment =
    numeral(pawnValue).value() / pawnDuration + numeral(pawnInterest).value();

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

      <HorizontalInput labelText="Nilai Gadai" htmlForText="pawnValue">
        <input
          name="pawnValue"
          className="input"
          type="text"
          placeholder="Rupiah"
          disabled={isLoading}
          value={pawnValue ? numeral(pawnValue).format('0,0') : ''}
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
        labelText="Bunga"
        htmlForText="pawnInterest"
        withAddOn="bulan"
      >
        <input
          name="pawnInterest"
          className="input"
          type="text"
          disabled={isLoading}
          value={pawnInterest ? numeral(pawnInterest).format('0,0') : ''}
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

      <HorizontalInput labelText="Pembayaran per bulan">
        <input
          className="input"
          type="text"
          value={
            pawnPayment > 0 && pawnPayment !== Infinity
              ? numeral(pawnPayment).format('0,0')
              : ''
          }
          disabled
          readOnly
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
