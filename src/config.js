import { GraphQLClient } from 'graphql-request';
import moment from 'moment';

// const endpoint = 'https://bikedealer-server.herokuapp.com/graphql';
const baseEndpoint = 'https://minimalistdeveloper.site/bikedealer-server';
const endpoint = `${baseEndpoint}/graphql`;
const companyAbbr = 'SBM';

// function getCookie(name) {
//   const value = `; ${document.cookie}`;
//   const parts = value.split(`; ${name}=`);
//   if (parts.length === 2)
//     return parts
//       .pop()
//       .split(';')
//       .shift();
//   return '';
// }

const graphQLClient = new GraphQLClient(endpoint, {
  headers: {
    // authorization: `Bearer ${getCookie('jwtToken')}`
  }
});

const loginGraphQLClient = new GraphQLClient(endpoint);

const prependNumbers = (value, digit = 3) => {
  return parseInt(value).toLocaleString('en-US', {
    minimumIntegerDigits: digit,
    useGrouping: false
  });
};

const formulaTransactionPaidValue = ({
  paymentId,
  transactionAngsuran,
  transactionDiscount,
  transactionDueDayDate,
  transactionDurationPaid,
  transactionTambahHutang,
  completePaymentList,
  transactionCreatedDate,
  transactionDetail,
  transactionPaymentDate
}) => {
  let bikeStockSourceId = 0;
  const totalPaid = completePaymentList
    .map(item => item.listDurationPaid)
    .reduce((a, b) => a + b, 0);

  if (transactionDurationPaid === 0) {
    return {
      interestValue: 0,
      angsuranKe: 0,
      transactionPaidValue: transactionTambahHutang * -1,
      totalTambahHutang: 0,
      totalAngsuran: 0,
      transactionPaidAngsuran: 0
    };
  }



  if (transactionDetail && transactionDetail[0]) {
    bikeStockSourceId = transactionDetail[0].bikeStockSourceId;
  }

  let currentDate = moment().set({
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0
  });

  if (transactionPaymentDate) {
    currentDate = moment(parseInt(transactionPaymentDate)).set({
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
  }

  const arrayDurationPaid = Array.from(Array(transactionDurationPaid).keys());
  const nextDueDate = arrayDurationPaid
    .map(value =>
      moment(parseInt(transactionCreatedDate))
        .add(totalPaid + value, 'months')
        .add(1, 'month')
        .date(transactionDueDayDate)
        .set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
    )
    .map(dateValue => [dateValue, dateValue >= moment()]);

  let interestValue = 0;

  nextDueDate.map(dateMap => {
    let offsetDay = moment.duration(currentDate.diff(dateMap[0])).asDays();

    if (dateMap[1]) {
      offsetDay = 0;
    }

    if (offsetDay > 5) {
      interestValue =
        interestValue + ((1 * 0.5) / 100) * offsetDay * transactionAngsuran;
    }

    // console.log('===============================================================')
    // console.log(offsetDay)
    // console.log(((1 * 0.5) / 100) * offsetDay * transactionAngsuran)
    // console.log('===============================================================')
  });

  const transactionPaidValue =
    interestValue +
    transactionAngsuran * transactionDurationPaid -
    transactionDiscount -
    transactionTambahHutang;

  const totalAngsuran = transactionAngsuran * transactionDurationPaid;

  let totalTambahHutang = 0;
  let angsuranKe = 0;

  const filteredCompletePaymentList = completePaymentList.filter(
    item => item.listid === paymentId
  );

  if (filteredCompletePaymentList.length > 0) {
    totalTambahHutang = filteredCompletePaymentList
      .map(item => item.listTambahHutang)
      .reduce((a, b) => a + b, 0);
  }

  const foundData = completePaymentList
    .map((item, index) => [item, index + 1])
    .find(item => parseInt(item[0].listId, 10) === parseInt(paymentId, 10));

  angsuranKe = completePaymentList
    .map(item => item.listDurationPaid)
    .reduce((a, b) => a + b, 0);

  // if (foundData) {
  //   angsuranKe = foundData[1];
  // }

  return {
    interestValue,
    angsuranKe,
    transactionPaidValue,
    totalTambahHutang,
    totalAngsuran,
    transactionPaidAngsuran: transactionAngsuran * transactionDurationPaid
  };
};

export default graphQLClient;
export {
  loginGraphQLClient,
  companyAbbr,
  formulaTransactionPaidValue,
  prependNumbers,
  baseEndpoint,
  endpoint
};
