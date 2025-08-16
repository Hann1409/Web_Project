import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './homepage/homepage.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AboutComponent } from './about/about.component';
import { PaymentComponent } from './policy/payment/payment.component';
import { PrivacyComponent } from './policy/privacy/privacy.component';
import { ReturnComponent } from './policy/return/return.component';
import { SearchComponent } from './search/search.component';
import { PayComponent } from './pay/pay.component';
import { CartComponent } from './cart/cart.component';
import { DetailComponent } from './detail/detail.component';
import { ShopComponent } from './shop/shop.component';
import { TopComponent } from './shop/top/top.component';
import { DressComponent } from './shop/dress/dress.component';
import { BasComponent } from './shop/bas/bas.component';
import { SellerComponent } from './seller/seller.component';
import { HotitemComponent } from './hotitem/hotitem.component';
import { CollectionComponent } from './collection/collection.component';
import { BreezyComponent } from './collection/breezy/breezy.component';
import { CharmComponent } from './collection/charm/charm.component';
import { JollyComponent } from './collection/jolly/jolly.component';
import { FlairComponent } from './collection/flair/flair.component';
import { CupidComponent } from './collection/cupid/cupid.component';
import { SaleComponent } from './sale/sale.component';

const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'about', component: AboutComponent },
  { path: 'policy/payment', component: PaymentComponent },
  { path: 'policy/privacy', component: PrivacyComponent },
  { path: 'policy/return', component: ReturnComponent },
  { path: 'search', component: SearchComponent },
  { path: 'pay', component: PayComponent },
  { path: 'cart', component: CartComponent },
  { path: 'detail/:id', component: DetailComponent },
  { path: 'shop', component: ShopComponent },
  { path: 'shop/top', component: TopComponent },
  { path: 'shop/dress', component: DressComponent },
  { path: 'shop/bas', component: BasComponent },
  {path: 'seller', component: SellerComponent},
  {path: 'hotitem', component:HotitemComponent},
  {path: 'collection', component: CollectionComponent},
  {path: 'collection/breezy', component: BreezyComponent},
  {path: 'collection/charm', component: CharmComponent},
  {path: 'collection/jolly', component: JollyComponent},
  {path: 'collection/flair', component: FlairComponent},
  {path: 'collection/cupid', component: CupidComponent},
  {path: 'sale', component: SaleComponent},
  // Add other routes here
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
