import React from 'react';

import Loading from '../Loading';

const PawnCustomerTable = props => {
  const { isLoading } = props;

  return (
    <React.Fragment>
      {isLoading ? (
        <Loading />
      ) : (
        <table>
          <thead>
            <tr>
              <th />
            </tr>
          </thead>
        </table>
      )}
    </React.Fragment>
  );
};

export default PawnCustomerTable;
