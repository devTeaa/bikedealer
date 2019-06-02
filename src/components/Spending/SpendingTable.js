import React from 'react';
import Loading from '../Loading';

const SpendingTable = props => {
  const {
    // Base
    isLoading,
    // ==========================================
    // State
    spendingList,
    // ==========================================
    // Function
    bindSpending,
    handleDelete
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table is-fullwidth">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Deskripsi</th>
          <th>Value</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {spendingList.map(item => (
          <tr key={item.spendingId}>
            <td>{item.spendingCreatedDate}</td>
            <td>{item.spendingDescription}</td>
            <td>{item.spendingValue}</td>
            <td>
              <div className="flex flex-g-1">
                <button
                  type="button"
                  className="button is-info"
                  onClick={() => bindSpending(item)}
                >
                  <i className="fas fa-pencil-alt" />
                </button>

                <button
                  type="button"
                  className="button is-danger"
                  onClick={() => handleDelete(item)}
                >
                  <i className="fas fa-times" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SpendingTable;
