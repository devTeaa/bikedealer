import React from 'react';

import HorizontalInput, { HorizontalButton } from '../Form/HorizontalForm';

const AppUserForm = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    appUserId,
    appUserUsername,
    appUserPassword,
    appUserLevel,
    // ==========================================
    // Function
    handleChange,
    handleSubmit,
    handleClear
  } = props;

  return (
    <form autoComplete="off">
      <HorizontalInput labelText="Username" htmlForText="appUserUsername">
        <input
          name="appUserUsername"
          className="input"
          type="text"
          disabled={isLoading}
          value={appUserUsername}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Password" htmlForText="appUserPassword">
        <input
          name="appUserPassword"
          className="input"
          type="password"
          disabled={isLoading}
          value={appUserPassword}
          onChange={handleChange}
        />
      </HorizontalInput>

      <HorizontalInput labelText="Level" htmlForText="appUserLevel">
        <span className="select is-fullwidth">
          <select
            name="appUserLevel"
            value={appUserLevel}
            onChange={handleChange}
          >
            <option>Silakan Pilih</option>
            <option value="1">Admin</option>
            <option value="2">Staff</option>
          </select>
        </span>
      </HorizontalInput>

      <HorizontalButton
        isLoading={isLoading}
        stateId={appUserId}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />
    </form>
  );
};

export default AppUserForm;
