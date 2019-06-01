import React from 'react';

const CustomerForm = props => {
  const {
    customerName,
    customerIdentityNumber,
    customerAddress,
    customerPhone,
    handleChange
  } = props;

  return (
    <form autoComplete="off">
      <div className="field">
        <label htmlFor="customerName" className="label">
          Name
        </label>
        <div className="control">
          <input
            name="customerName"
            className="input"
            type="text"
            placeholder="Nama Pelanggan"
            value={customerName}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="customerIdentityNumber" className="label">
          No KTP
        </label>
        <div className="control">
          <input
            name="customerIdentityNumber"
            className="input"
            type="text"
            placeholder="No KTP"
            value={customerIdentityNumber}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="customerAddress" className="label">
          Alamat
        </label>
        <div className="control">
          <input
            name="customerAlamat"
            className="input"
            type="text"
            placeholder="Alamat Pelanggan"
            value={customerAddress}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="customerPhone" className="label">
          HP
        </label>
        <div className="control">
          <input
            name="No Handphone"
            className="input"
            type="text"
            placeholder="customerPhone"
            value={customerPhone}
            onChange={handleChange}
          />
        </div>
      </div>
    </form>
  );
};

export default CustomerForm;
