import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HomepageComponent } from './homepage/homepage.component';

import { RegisterComponent } from './register/register.component';
import { DetailComponent } from './detail/detail.component';
import { PayComponent } from './pay/pay.component';
import { SearchComponent } from './search/search.component';
import { ReturnComponent } from './policy/return/return.component';
import { PaymentComponent } from './policy/payment/payment.component';
import { PrivacyComponent } from './policy/privacy/privacy.component';
import { AboutComponent } from './about/about.component';
import { TopComponent } from './shop/top/top.component';
import { BasComponent } from './shop/bas/bas.component';
import { DressComponent } from './shop/dress/dress.component';
import { ShopComponent } from './shop/shop.component';
import { HotitemComponent } from './hotitem/hotitem.component';
import { CollectionComponent } from './collection/collection.component';
import { SellerComponent } from './seller/seller.component';
import { SaleComponent } from './sale/sale.component';
import { CupidComponent } from './collection/cupid/cupid.component';
import { BreezyComponent } from './collection/breezy/breezy.component';
import { FlairComponent } from './collection/flair/flair.component';
import { CharmComponent } from './collection/charm/charm.component';
import { JollyComponent } from './collection/jolly/jolly.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './login/login.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomepageComponent,
    RegisterComponent,
    DetailComponent,  
    PayComponent,
    SearchComponent,
    ReturnComponent,
    PaymentComponent,
    PrivacyComponent,
    AboutComponent,
    TopComponent,
    BasComponent,
    DressComponent,
    ShopComponent,
    HotitemComponent,
    CollectionComponent,
    SellerComponent,
    SaleComponent,
    CupidComponent,
    BreezyComponent,
    FlairComponent,
    CharmComponent,
    JollyComponent,
    CartComponent,
    LoginComponent,
  ],
  
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule,
    HttpClientModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
