import BikeStock from '../views/BikeStock';
import Customer from '../views/Customer';
import Home from '../views/Home';
import Spending from '../views/Spending';
import VendorBrand from '../views/VendorBrand';

const routes = [
  {
    url: '/',
    name: 'Home',
    component: Home,
    showOnHeader: true
  },
  {
    url: '/customer',
    name: 'Customer',
    component: Customer,
    showOnHeader: true
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand,
    showOnHeader: true
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending,
    showOnHeader: true
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock,
    showOnHeader: true
  }
];

export default routes;
