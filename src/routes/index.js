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
    showOnHeader: true,
    menuLabel: false
  },
  {
    url: '/customer',
    name: 'Customer',
    component: Customer,
    showOnHeader: true,
    menuLabel: 'Master'
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand,
    showOnHeader: true,
    menuLabel: 'Master'
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending,
    showOnHeader: true,
    menuLabel: 'Transaction'
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock,
    showOnHeader: true,
    menuLabel: 'Master'
  }
];

export default routes;
