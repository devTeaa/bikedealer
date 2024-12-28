import AppUser from '../views/AppUser';
import BikeStock from '../views/BikeStock';
import BikeStockFormView from '../views/BikeStock/BikeStockFormView';
import Customer from '../views/Customer';
import Home from '../views/Home';
import Outstanding from '../views/Outstanding';
import OutstandingFormView from '../views/Outstanding/OutstandingFormView';
import Payment from '../views/Payment';
import PaymentFormView from '../views/Payment/PaymentFormView';
import PayLoanFormView from '../views/PayLoan/PayLoanFormView';
import Spending from '../views/Spending';
import VendorBrand from '../views/VendorBrand';
import OutstandingInvoice from '../views/Report/OutstandingInvoice';
import PaymentInvoice from '../views/Report/PaymentInvoice';
import PayLoanInvoice from '../views/Report/PayLoanInvoice';
import TransactionsDue from '../views/TransactionsDue';
import MonthlyReport from '../views/Report/MonthlyReport';

const Master = 'Master';
const Transaction = 'Transaction';

const routes = [
  {
    url: '/',
    name: 'Home',
    component: Home,
    showOnHeader: true,
    menuLabel: false,
    menuIcon: 'fal fa-home',
    level: 2
  },
  {
    url: '/customer',
    name: 'Customer',
    component: Customer,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-user',
    level: 2
  },
  {
    url: '/vendorbrand',
    name: 'Vendor & Brand',
    component: VendorBrand,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-store-alt',
    level: 2
  },
  {
    url: '/bikestock',
    name: 'Bike Stock',
    component: BikeStock,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-motorcycle',
    level: 2
  },
  {
    url: '/bikestock/:id?',
    name: 'Bike Stock Form',
    component: BikeStockFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/appuser',
    name: 'App User',
    component: AppUser,
    showOnHeader: true,
    menuLabel: Master,
    menuIcon: 'fal fa-user-circle',
    level: 1
  },
  {
    url: '/spending',
    name: 'Spending',
    component: Spending,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-money-bill-alt',
    level: 2
  },
  {
    url: '/outstanding',
    name: 'Oustanding',
    component: Outstanding,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-credit-card-front',
    level: 2
  },
  {
    url: '/outstandingForm/:id?',
    name: 'Oustanding Form',
    component: OutstandingFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payment',
    name: 'Payment',
    component: Payment,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-comment-dollar',
    level: 2
  },
  {
    url: '/payment/:id',
    name: 'Payment',
    component: PaymentFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payment/:id/:payId',
    name: 'Payment',
    component: PaymentFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payloan/:id',
    name: 'PayLoan',
    component: PayLoanFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payloan/:id/:payId',
    name: 'PayLoan',
    component: PayLoanFormView,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/outstanding/print/:id',
    name: 'OutstandingInvoice',
    component: OutstandingInvoice,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payment/print/:id/:payId',
    name: 'PaymentInvoice',
    component: PaymentInvoice,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/payloan/print/:id/:payId',
    name: 'PayLoanInvoice',
    component: PayLoanInvoice,
    showOnHeader: false,
    menuLabel: false,
    level: 2
  },
  {
    url: '/transactions-due',
    name: 'Due List',
    component: TransactionsDue,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-calendar-exclamation',
    level: 2
  },
  {
    url: '/reports',
    name: 'Reports',
    component: MonthlyReport,
    showOnHeader: true,
    menuLabel: Transaction,
    menuIcon: 'fal fa-table',
    level: 1
  },
];

export default routes;
