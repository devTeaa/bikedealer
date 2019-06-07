/* eslint-disable prefer-destructuring */
import React from 'react';
import numeral from 'numeral';

import HorizontalInput from '../Form/HorizontalForm';

const OutstandingBikeStockDetail = props => {
  const { bikeStockList, outstandingBikeStockId } = props;

  let bikeStockPlateNumber = '';
  let bikeStockVendor = '';
  let bikeStockBrand = '';
  let bikeStockBuy = '';
  let bikeStockSell = '';

  if (outstandingBikeStockId) {
    const bikeStockData = bikeStockList.filter(
      x => x.bikeStockId === outstandingBikeStockId
    )[0];

    bikeStockPlateNumber = bikeStockData.bikeStockPlateNumber;
    bikeStockVendor = bikeStockData.bikeStockVendor;
    bikeStockBrand = bikeStockData.bikeStockBrand;
    bikeStockBuy = bikeStockData.bikeStockBuy;
    bikeStockSell = bikeStockData.bikeStockSell;
  }

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="No Plat" htmlForText="bikeStockPlateNumber">
        <input
          name="bikeStockPlateNumber"
          className="input"
          type="text"
          disabled
          readOnly
          value={outstandingBikeStockId ? bikeStockPlateNumber : ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Vendor" htmlForText="bikeStockVendor">
        <input
          name="bikeStockVendor"
          className="input"
          type="text"
          disabled
          readOnly
          value={outstandingBikeStockId ? bikeStockVendor : ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Brand" htmlForText="bikeStockBrand">
        <input
          name="bikeStockBrand"
          className="input"
          type="text"
          disabled
          readOnly
          value={outstandingBikeStockId ? bikeStockBrand : ''}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Harga Beli" htmlForText="bikeStockBuy">
        <input
          name="bikeStockBuy"
          className="input"
          type="text"
          disabled
          readOnly
          value={
            outstandingBikeStockId ? numeral(bikeStockBuy).format('0,0') : ''
          }
        />
      </HorizontalInput>

      <HorizontalInput labelText="Harga Jual" htmlForText="bikeStockSell">
        <input
          name="bikeStockSell"
          className="input"
          type="text"
          disabled
          readOnly
          value={
            outstandingBikeStockId ? numeral(bikeStockSell).format('0,0') : ''
          }
        />
      </HorizontalInput>
    </form>
  );
};
export default OutstandingBikeStockDetail;
