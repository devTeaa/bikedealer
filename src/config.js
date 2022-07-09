import { GraphQLClient } from 'graphql-request';
import moment from 'moment';

// const endpoint = 'https://bikedealer-server.herokuapp.com/graphql';
const endpoint = 'https://minimalistdeveloper.site/bikedealer-server/graphql';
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
  completePaymentList
}) => {
  const offsetDay = moment().format('DD') - transactionDueDayDate;

  let interestValue = 0;

  if (offsetDay > 5) {
    interestValue = ((1 * 0.5) / 100) * offsetDay * transactionAngsuran;
  }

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

  if (foundData) {
    angsuranKe = foundData[1];
  }

  return {
    offsetDay,
    interestValue,
    angsuranKe,
    transactionPaidValue,
    totalTambahHutang,
    totalAngsuran
  };
};

export default graphQLClient;
export {
  loginGraphQLClient,
  companyAbbr,
  formulaTransactionPaidValue,
  prependNumbers
};
