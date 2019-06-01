import Home from '../Views/Home';
import Customer from '../Views/Customer';

const routes = [
  {
    url: '/',
    name: 'Home',
    component: Home
  },
  {
    url: '/customer',
    name: 'Customer',
    component: Customer
  }
];

export default routes;
