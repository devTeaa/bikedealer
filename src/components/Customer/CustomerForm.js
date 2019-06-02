import React from 'react';

const CustomerForm = props => {
  const {
    isLoading,
    customerId,
    customerName,
    customerIdentityNumber,
    customerAddress,
    customerPhone,
    handleChange,
    handleSubmit,
    clearCustomer
  } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="customerName" className="label">
            Name
          </label>
        </div>
        <div className="field-body">
          <div className="field">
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
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="customerIdentityNumber" className="label">
            No KTP
          </label>
        </div>
        <div className="field-body">
          <div className="field">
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
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="customerAddress" className="label">
            Alamat
          </label>
        </div>
        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="customerAddress"
                className="input"
                type="text"
                placeholder="Alamat Pelanggan"
                value={customerAddress}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="customerPhone" className="label">
            HP
          </label>
        </div>
        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="customerPhone"
                className="input"
                type="text"
                placeholder="customerPhone"
                value={customerPhone}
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
                type="button"
                disabled={isLoading}
                className={
                  isLoading
                    ? 'button is-primary is-loading'
                    : 'button is-primary'
                }
                onClick={handleSubmit}
              >
                {customerId ? 'Update' : 'Submit'}
              </button>
              <button
                type="button"
                className={customerId ? 'button' : 'none'}
                onClick={clearCustomer}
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

export default CustomerForm;
