import { Component  , ViewChild ,  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-purchase',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './purchase.component.html',
  styleUrl: './purchase.component.css'
})
export class PurchaseComponent {
  @ViewChild('purchaseForm') purchaseForm: any;
  showConfirmation = false;
  imageSrc = "assets/images/purchase_background.jpg";
  brands = ['Toyota', 'Ford', 'Hyundai'];
  selectedBrand: string = '';
  models: { [key: string]: string[] } = {
    'Toyota': ['Model1', 'Model2', 'Model3', 'Model4', 'Model5', 'Model6'],
    'Ford': ['ModelA', 'ModelB', 'ModelC', 'ModelD', 'ModelE', 'ModelF'],
    'Hyundai': ['ModelX', 'ModelY', 'ModelZ', 'ModelP', 'ModelQ', 'ModelR']
  };

  onSubmit() {

    this.showConfirmation = true;
  }
}
