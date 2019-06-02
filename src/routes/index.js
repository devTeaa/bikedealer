import Home from '../Views/Home';
import Customer from '../Views/Customer';
import VendorBrand from '../Views/VendorBrand';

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
  }
];

export default routes;
