import React from 'react';

const SpendingForm = props => {
  const { spendingDescription, spendingValue, handleChange } = props;

  return (
    <form autoComplete="off">
      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="spendingDescription" className="label">
            Keterangan
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="spendingDescription"
                className="input"
                type="text"
                placeholder="Deskripsi"
                value={spendingDescription}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="field is-horizontal">
        <div className="field-label is-normal">
          <label htmlFor="spendingValue" className="label">
            Nilai
          </label>
        </div>

        <div className="field-body">
          <div className="field">
            <div className="control">
              <input
                name="spendingValue"
                className="input"
                type="text"
                placeholder="Rupiah"
                value={spendingValue}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SpendingForm;
