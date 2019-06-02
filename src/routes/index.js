import Home from '../Views/Home';
import Customer from '../Views/Customer';
import VendorBrand from '../Views/VendorBrand';
import Spending from '../Views/Spending';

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
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending
  }
];

export default routes;
