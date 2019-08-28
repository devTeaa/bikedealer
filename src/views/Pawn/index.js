import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import graphQLClient from '../../config';
import { ShowError } from '../../components/Message';
import { HandleError } from '../../components/Error';

class Pawn extends Component {
  constructor() {
    super();
    this.state = {
      pawnList: []
    };
  }

  async componentDidMount() {
    try {
      await this.populatePawn();
    } catch (ex) {
      ShowError(HandleError(ex));
    }
  }

  async populatePawn() {
    return new Promise(async (resolve, reject) => {
      try {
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
                customer {
                  name
                },
              }
            }
          }
        `;

        const {
          transactionsConnection: { transactions: pawnList }
        } = await graphQLClient.request(query, {
          first: 5,
          offset: 0
        });

        this.setState({ pawnList });
      } catch (ex) {
        reject(ex);
      }
    });
  }

  render() {
    const { pawnList } = this.state;

    console.log(pawnList);

    return (
      <div className="flex flex-as-column flex-g-1">
        <div className="flex">
          <Link className="button is-primary" to="/pawnForm">
            Form Pawn
          </Link>
        </div>
      </div>
    );
  }
}

export default Pawn;
