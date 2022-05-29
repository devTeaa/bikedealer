import { GraphQLClient } from 'graphql-request';

const endpoint = 'https://bikedealer-server.herokuapp.com/graphql';
const companyAbbr = 'SBP';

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

export default graphQLClient;
export { loginGraphQLClient, companyAbbr };
