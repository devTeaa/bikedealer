import Home from '../Views/Home';
import BikeStock from '../Views/BikeStock';
import Customer from '../Views/Customer';
import Spending from '../Views/Spending';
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
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock
  }
];

export default routes;
