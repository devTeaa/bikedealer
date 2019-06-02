import Home from '../views/Home';
import BikeStock from '../views/BikeStock';
import Customer from '../views/Customer';
import Spending from '../views/Spending';
import VendorBrand from '../views/VendorBrand';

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
