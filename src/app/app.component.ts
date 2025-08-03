// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { BrandsComponent } from './brands/brands.component';
import { ContactComponent } from './contact-form/contact-form.component';
import { PurchaseComponent} from './purchase/purchase.component';
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'brands', component: BrandsComponent },
  { path: 'contact-form', component: ContactComponent },
  { path: 'purchase', component: PurchaseComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppComponent {
}
