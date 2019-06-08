import AppUser from '../views/AppUser';
import BikeStock from '../views/BikeStock';
import Customer from '../views/Customer';
import Home from '../views/Home';
import OutstandingForm from '../views/Outstanding/OutstandingForm';
import Spending from '../views/Spending';
import VendorBrand from '../views/VendorBrand';
import Outstanding from '../views/Outstanding';

const routes = [
  {
    url: '/',
    name: 'Home',
    component: Home,
    showOnHeader: true,
    menuLabel: false,
    menuIcon: 'fal fa-home'
  },
  {
    url: '/customer',
    name: 'Customer',
    component: Customer,
    showOnHeader: true,
    menuLabel: 'Master',
    menuIcon: 'fal fa-user'
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand,
    showOnHeader: true,
    menuLabel: 'Master',
    menuIcon: 'fal fa-store-alt'
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock,
    showOnHeader: true,
    menuLabel: 'Master',
    menuIcon: 'fal fa-motorcycle'
  },
  {
    url: '/appuser',
    name: 'App User',
    component: AppUser,
    showOnHeader: true,
    menuLabel: 'Master',
    menuIcon: 'fal fa-user-circle'
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending,
    showOnHeader: true,
    menuLabel: 'Transaction',
    menuIcon: 'fal fa-money-bill-alt'
  },
  {
    url: '/outstanding',
    name: 'Oustanding',
    component: Outstanding,
    showOnHeader: true,
    menuLabel: 'Transaction',
    menuIcon: 'fal fa-credit-card-front'
  },
  {
    url: '/outstandingForm/:id?',
    name: 'Oustanding Form',
    component: OutstandingForm,
    showOnHeader: false,
    menuLabel: false
  }
];

export default routes;
