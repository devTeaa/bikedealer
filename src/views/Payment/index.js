import React, { Component } from 'react';

import graphQLClient from '../../config';
import { ShowSuccess, ShowError, ShowConfirm } from '../../components/Message';
import { HandleError } from '../../components/Error';
// import * as Regex from '../../components/Regex';
import PaymentTable from '../../components/Payment/PaymentTable';
import { handlePaging } from '../../components/Table/TableFootPaging';

class Outstanding extends Component {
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
      paymentList: []
    };

    this.handlePaging = this.handlePaging.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  async componentDidMount() {
    this.setState({ isLoading: true });

    try {
      await this.populatePayment();
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  async populatePayment(pagingIndex = 0) {
    return new Promise(async (resolve, reject) => {
      try {
        const { pagingCount } = this.state;

        const query = `
          query TransactionPaymentsConnection($first: Int!, $offset: Int!) {
            transactionPaymentsConnection(first: $first, offset: $offset, isActive: true) {
              totalCount
              transactionPayments {
                id,
                paid_value,
                discount,
                duration_paid,
                tambah_hutang,
                transaction {
                  id,
                  duration,
                  angsuran,
                  due_day_date,
                  customer {
                    name,
                    phone,
                    comment
                  }
                  transaction_detail {
                    stock {
                      id,
                      plate_number,
                      no_rangka,
                      no_mesin,
                      manuf_date,
                      no_bpkp,
                      warna,
                      brand {
                        name,
                        vendor {
                          name
                        }
                      }
                      source {
                        id,
                        description
                      }
                    }
                  }
                }
              }
            }
          }
        `;

        const {
          transactionPaymentsConnection: { totalCount, transactionPayments }
        } = await graphQLClient.request(query, {
          first: pagingCount,
          offset: pagingCount * pagingIndex
        });

        const paymentList = transactionPayments.map(item => ({
          paymentId: item.id,
          paymentPaidValue: item.paid_value,
          paymentDiscount: item.discount,
          paymentDurationPaid: item.duration_paid,
          paymentTambahHutang: item.tambah_hutang,
          paymentTransactionId: item.transaction.id,
          paymentTransactionDuration: item.transaction.duration,
          paymentAngsuran: item.transaction.angsuran,
          paymentDueDayDate: item.transaction.due_day_date,
          paymentCustomer: {
            customerName: item.transaction.customer.name,
            customerPhone: item.transaction.customer.phone,
            customerComment: item.transaction.customer.comment
          },
          paymentDetail: item.transaction.transaction_detail.map(child => ({
            bikeStockPlateNumber: child.stock.plate_number,
            bikeStockNoRangka: child.stock.no_rangka,
            bikeStockNoMesin: child.stock.no_mesin,
            bikeStockManufDate: child.stock.manuf_date,
            bikeStockBpkpId: child.stock.no_bpkp || '',
            bikeStockWarna: child.stock.warna || '',
            bikeStockBrand: child.stock.brand.name,
            bikeStockVendor: child.stock.brand.vendor.name,
            bikeStockSourceId: child.stock.source.id,
            bikeStockSource: child.stock.source.description
          }))
        }));

        this.setState({ totalCount, paymentList });

        resolve('Completed');
      } catch (ex) {
        reject(ex);
      }
    });
  }

  async handleDelete(data) {
    const isConfirm = await ShowConfirm('Apakah anda yakin ingin menghapus?');
    if (isConfirm) {
      this.setState({ isLoading: true });

      try {
        const query = `
         mutation DeleteTransactionPayment($paymentId: ID!) {
            deleteTransactionPayment(id: $paymentId) { id }
          }
        `;

        const { paymentId } = data;

        await graphQLClient.request(query, {
          paymentId
        });

        await this.populatePayment();

        ShowSuccess('Berhasil menghapus data');
        this.setState({ ...data });
      } catch (ex) {
        ShowError(HandleError(ex));
      }

      this.setState({ isLoading: false });
    }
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

      await this.populatePayment(pagingIndex);
    } catch (ex) {
      ShowError(HandleError(ex));
    }

    this.setState({ isLoading: false });
  }

  render() {
    const {
      // Base
      isLoading,
      totalCount,
      pagingCount,
      pagingIndex,
      // ==========================================
      // State
      paymentList
    } = this.state;

    return (
      <div className="flex flex-as-column flex-g-1 columns scrollable-table-div">
        <PaymentTable
          isLoading={isLoading}
          totalCount={totalCount}
          pagingIndex={pagingIndex}
          pagingCount={pagingCount}
          paymentList={paymentList}
          // ==========================================
          // Function
          handlePaging={this.handlePaging}
          handleDelete={this.handleDelete}
        />
      </div>
    );
  }
}

export default Outstanding;
