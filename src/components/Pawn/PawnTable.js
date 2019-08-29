import React from 'react';
import { Link } from 'react-router-dom';
import numeral from 'numeral';

import Loading from '../Loading';
import TableFootPaging from '../Table/TableFootPaging';

const PawnTable = props => {
  const {
    // Base
    isLoading,
    totalCount,
    pagingCount,
    pagingIndex,
    // ==========================================
    // State
    pawnList,
    // ==========================================
    // Function
    handlePaging
  } = props;

  if (isLoading) return <Loading />;

  return (
    <table className="table table-with-action is-hoverable">
      <thead>
        <tr>
          <th>No ID</th>
          <th>Pelanggan</th>
          <th>Detail Gadai</th>
          <th>Cicilan</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {pawnList.length > 0 ? (
          pawnList.map(item => {
            const {
              pawnId,
              pawnValue,
              pawnDuration,
              pawnCustomerName,
              pawnCustomerPhone,
              pawnInterest
            } = item;

            return (
              <tr key={pawnId}>
                <td>{pawnId}</td>

                <td>
                  <div className="flex flex-as-column">
                    <span>{pawnCustomerName}</span>

                    <span>{pawnCustomerPhone}</span>
                  </div>
                </td>

                <td>
                  <div className="flex flex-as-column flex-g-2">
                    {item.pawnDetail.map(child => {
                      const {
                        bikeStockPlateNumber,
                        bikeStockVendor,
                        bikeStockBrand
                      } = child;

                      return (
                        <div
                          key={bikeStockPlateNumber}
                          className="flex flex-g-1"
                        >
                          <strong>{bikeStockPlateNumber}</strong>
                          <span>
                            {bikeStockBrand} ({bikeStockVendor})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </td>

                <td>
                  Rp{' '}
                  {numeral(pawnValue / pawnDuration + pawnInterest).format(
                    '0,0'
                  )}
                </td>

                <td>
                  <div className="flex flex-g-1">
                    <Link
                      type="button"
                      className="button is-info"
                      to={`/pawnform/${pawnId}`}
                    >
                      <i className="fal fa-search" />
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })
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

export default PawnTable;
