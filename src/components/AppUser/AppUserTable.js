import React from 'react';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const AppUserTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    appUserList,
    // ==========================================
    // Functions
    bindAppUser,
    handleDelete,
    handlePaging
  } = props;

  if (isLoading) {
    return <Loading />;
  }

  return (
    <table className="table table-with-action is-fullwidth">
      <thead>
        <tr>
          <th>Username</th>
          <th>Level</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {appUserList.length > 0 ? (
          appUserList.map(item => (
            <tr key={item.appUserId}>
              <td>{item.appUserUsername}</td>
              <td>{item.appUserLevel}</td>
              <td>
                <div className="flex flex-g-1">
                  <button
                    type="button"
                    className="button is-info"
                    onClick={() => bindAppUser(item)}
                  >
                    <i className="fal fa-pencil-alt" />
                  </button>

                  <button
                    type="button"
                    className="button is-danger"
                    onClick={() => handleDelete(item)}
                  >
                    <i className="fal fa-times" />
                  </button>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5">No Data</td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <th colSpan="5">
            <TableFootPaging
              totalCount={totalCount}
              pagingCount={pagingCount}
              pagingIndex={pagingIndex}
              handlePaging={handlePaging}
            />
          </th>
        </tr>
      </tfoot>
    </table>
  );
};

export default AppUserTable;
