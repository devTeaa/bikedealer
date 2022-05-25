import AppUser from '../views/AppUser';
import BikeStock from '../views/BikeStock';
import BikeStockFormView from '../views/BikeStock/BikeStockFormView';
import Customer from '../views/Customer';
import Home from '../views/Home';
import Outstanding from '../views/Outstanding';
import OutstandingFormView from '../views/Outstanding/OutstandingFormView';
import Payment from '../views/Payment';
import PaymentFormView from '../views/Payment/PaymentFormView';
import VendorBrand from '../views/VendorBrand';

const Master = 'Master';
const Transaction = 'Transaction';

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
    menuLabel: Master,
    menuIcon: 'fal fa-user'
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-store-alt'
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-motorcycle'
  },
  {
    url: '/bikestock/:id?',
    name: 'Bike Stock Form',
    component: BikeStockFormView,
    showOnHeader: false,
    menuLabel: false
  },
  {
    url: '/appuser',
    name: 'App User',
    component: AppUser,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-user-circle'
  },
  {
    url: '/outstanding',
    name: 'Oustanding',
    component: Outstanding,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-credit-card-front'
  },
  {
    url: '/outstandingForm/:id?',
    name: 'Oustanding Form',
    component: OutstandingFormView,
    showOnHeader: false,
    menuLabel: false
  },
  {
    url: '/payment',
    name: 'Payment',
    component: Payment,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-comment-dollar'
  },
  {
    url: '/payment/:id',
    name: 'Payment',
    component: PaymentFormView,
    showOnHeader: false,
    menuLabel: false
  },
  {
    url: '/payment/:id/:payId',
    name: 'Payment',
    component: PaymentFormView,
    showOnHeader: false,
    menuLabel: false
  }
];

export default routes;
