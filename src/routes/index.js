import AppUser from '../views/AppUser';
import BikeStock from '../views/BikeStock';
import BikeStockFormView from '../views/BikeStock/BikeStockFormView';
import Customer from '../views/Customer';
import Home from '../views/Home';
import Outstanding from '../views/Outstanding';
import OutstandingFormView from '../views/Outstanding/OutstandingFormView';
import Payment from '../views/Payment';
import Spending from '../views/Spending';
import VendorBrand from '../views/VendorBrand';
import Pawn from '../views/Pawn';
import PawnFormView from '../views/Pawn/PawnFormView';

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
    url: '/bikestock/id',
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
    url: '/spending',
    name: 'Spending',
    component: Spending,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-money-bill-alt'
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
    showOnHeader: false,
    menuLabel: false
  },
  {
    url: '/pawn',
    name: 'Pawn',
    component: Pawn,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-balance-scale'
  },
  {
    url: '/pawnForm/:id?',
    name: 'Pawn',
    component: PawnFormView,
    showOnHeader: false,
    menuLabel: false
  },
  {
    url: '/pawnForm',
    name: 'Payment',
    component: PawnFormView,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-comment-dollar'
  }
];

export default routes;
