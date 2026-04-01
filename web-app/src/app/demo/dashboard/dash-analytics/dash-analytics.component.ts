// angular import
import { Component } from '@angular/core';

// project import
import { ProductSaleComponent } from './product-sale/product-sale.component';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { PlaceholderCard1Component } from 'src/app/theme/shared/components/placeholder-card/placeholder-1.component';
import { UniqueVisitorChartComponent } from './unique-visitor-chart/unique-visitor-chart.component';
import { Customers1ChartComponent } from './customers-1-chart/customers-1-chart.component';
import { Customers2ChartComponent } from './customers-2-chart/customers-2-chart.component';
import { SeoChartComponent } from './seo-chart/seo-chart.component';
import { ConversionChartComponent } from './conversion-chart/conversion-chart.component';

@Component({
  selector: 'app-dash-analytics',
  imports: [
    ProductSaleComponent,
    SharedModule,
    PlaceholderCard1Component,
    UniqueVisitorChartComponent,
    Customers1ChartComponent,
    Customers2ChartComponent,
    SeoChartComponent,
    ConversionChartComponent
  ],
  templateUrl: './dash-analytics.component.html',
  styleUrls: ['./dash-analytics.component.scss']
})
export class DashAnalyticsComponent {
  // public method
  cards = [
    {
      background: 'bg-c-blue',
      title: 'Orders Received',
      icon: 'icon-shopping-cart',
      text: 'Completed Orders',
      number: '486',
      no: '351'
    },
    {
      background: 'bg-c-green',
      title: 'Total Sales',
      icon: 'icon-tag',
      text: 'This Month',
      number: '1641',
      no: '213'
    },
    {
      background: 'bg-c-yellow',
      title: 'Revenue',
      icon: 'icon-repeat',
      text: 'This Month',
      number: '$42,56',
      no: '$5,032'
    },
    {
      background: 'bg-c-red',
      title: 'Total Profit',
      icon: 'icon-shopping-cart',
      text: 'This Month',
      number: '$9,562',
      no: '$542'
    }
  ];

  images = [
    {
      src: 'assets/images/gallery-grid/img-grd-gal-1.jpg',
      title: 'Old Scooter',
      size: 'PNG-100KB'
    },
    {
      src: 'assets/images/gallery-grid/img-grd-gal-2.jpg',
      title: 'Wall Art',
      size: 'PNG-150KB'
    },
    {
      src: 'assets/images/gallery-grid/img-grd-gal-3.jpg',
      title: 'Microphone',
      size: 'PNG-150KB'
    }
  ];
}
