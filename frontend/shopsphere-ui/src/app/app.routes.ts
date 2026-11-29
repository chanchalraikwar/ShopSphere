
import { Routes } from '@angular/router';

import { Home } from './features/home/pages/home/home';

import { ProductList } from './features/products/pages/product-list/product-list';
import { ProductDetail } from './features/products/pages/product-detail/product-detail';
import { CartPage } from './features/cart/pages/cart-page/cart-page';

import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Profile } from './features/account/pages/profile/profile';
import { authGuard } from './features/auth/guards/auth.guard';
import { Checkout } from './features/checkout/pages/checkout/checkout';

import { OrderHistory } from './features/orders/pages/order-history/order-history';
import { OrderDetail } from './features/orders/pages/order-detail/order-detail';
import { OrderConfirmation } from './features/orders/pages/order-confirmation/order-confirmation';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },

  { path: 'cart', component: CartPage },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'checkout', component: Checkout, canActivate: [authGuard] },

  { path: 'orders', component: OrderHistory, canActivate: [authGuard] },
  { path: 'orders/:id', component: OrderDetail, canActivate: [authGuard] },

  {
    path: 'order-confirmation/:id',
    component: OrderConfirmation,
    canActivate: [authGuard]
  },

  { path: '**', redirectTo: '' }
];
