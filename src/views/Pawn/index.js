import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';
import PawnTable from '../../components/Pawn/PawnTable';
import { handlePaging } from '../../components/Table/TableFootPaging';

class Pawn extends Component {
  constructor() {
    super();
    this.state = {
      // Base
      isLoading: false,
      pagingIndex: 0,
      pagingCount: 5,
      totalCount: 0,
      // ==========================================
      // State
      pawnList: []
      // ==========================================
    };

    this.handlePaging = this.handlePaging.bind(this);
  }

  async componentDidMount() {
    try {
      await this.populatePawn();
    } catch (ex) {
      ShowError(HandleError(ex));
    }
  }

  async populatePawn(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const { pagingCount } = this.state;

        const query = `
          query TransactionsConnection($first: Int!, $offset: Int!) {
            transactionsConnection(first: $first, offset: $offset, isActive: true, filter: {
              transaction_type_id: {
                equal: "2"
              }
            }) {
              totalCount,
              transactions {
                id,
                value,
                duration,
                interest,
                due_day_date,
                customer {
                  name,
                  phone
                },
                transaction_detail {
                  id,
                  stock {
                    plate_number,
                    brand {
                      name,
                      vendor {
                        name
                      }
                    }
                  }
                }
              }
            }
          }
        `;

        const {
          transactionsConnection: { totalCount, transactions }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingCount * pagingIndex
        });

        const pawnList = transactions.map(item => ({
          pawnId: item.id,
          pawnValue: item.value,
          pawnDuration: item.duration,
          pawnInterest: item.interest,
          pawnCustomerName: item.customer.name,
          pawnCustomerPhone: item.customer.phone,
          pawnDetail: item.transaction_detail.map(child => ({
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name
          }))
        }));

        this.setState({ totalCount, pawnList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handlePaging(command) {
    this.setState({ isLoading: true });

    try {
      const { pagingCount, totalCount } = this.state;
      let { pagingIndex } = this.state;

      pagingIndex = handlePaging(command, totalCount, pagingCount, pagingIndex);

      this.setState({
        pagingIndex
      });

      await this.populatePawn(pagingIndex);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      pagingIndex,
      pagingCount,
      totalCount,
      // ==========================================
      // State
      pawnList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/pawnForm">
            Form Pawn
          </Link>
        </div>

        <PawnTable
          // Base
          isLoading={isLoading}
          totalCount={totalCount}
          pagingCount={pagingCount}
          pagingIndex={pagingIndex}
          // ==========================================
          // State
          pawnList={pawnList}
          // ==========================================
          // Function
          handlePaging={this.handlePaging}
        />
      </div>
    );
  }
}

export default Pawn;
