import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard').then(m => m.DashboardComponent) },
  { path: 'dashboard/inquiry', loadComponent: () => import('./components/inquiry-data/inquiry-data').then(m => m.InquiryDataComponent) },
  { path: 'dashboard/sales-order', loadComponent: () => import('./components/sales-order-data/sales-order-data').then(m => m.SalesOrderDataComponent) },
  { path: 'dashboard/delivery', loadComponent: () => import('./components/delivery-list/delivery-list').then(m => m.DeliveryListComponent) },
  { path: 'profile', loadComponent: () => import('./components/customer-profile/customer-profile').then(m => m.CustomerProfileComponent) },
  { path: 'financial/invoice-details', loadComponent: () => import('./components/invoice-details/invoice-details').then(m => m.InvoiceDetailsComponent) },
  { path: 'financial/payments-aging', loadComponent: () => import('./components/payments-aging/payments-aging').then(m => m.PaymentsAgingComponent) },
  { path: 'financial/credit-debit-memo', loadComponent: () => import('./components/credit-debit-memo/credit-debit-memo').then(m => m.CreditDebitMemoComponent) },
  { path: 'financial/overall-sales', loadComponent: () => import('./components/overall-sales-data/overall-sales-data').then(m => m.OverallSalesDataComponent) },
];
