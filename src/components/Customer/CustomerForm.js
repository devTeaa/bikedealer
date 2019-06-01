import React from 'react';

const CustomerForm = () => {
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
            placeholder="customerName"
          />
        </div>
      </div>
    </form>
  );
};

export default CustomerForm;
