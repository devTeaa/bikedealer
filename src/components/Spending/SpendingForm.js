import React from 'react';

const SpendingForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    spendingId,
    spendingDescription,
    spendingValue,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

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
                disabled={isLoading}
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
                disabled={isLoading}
                type="text"
                placeholder="Rupiah"
                value={spendingValue}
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
                {spendingId ? 'Update' : 'Submit'}
              </button>
              <button
                type="button"
                className={spendingId ? 'button' : 'none'}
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

export default SpendingForm;
