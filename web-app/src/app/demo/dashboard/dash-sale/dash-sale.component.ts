// Angular Import
import { Component } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { PlaceholderCard1Component } from 'src/app/theme/shared/components/placeholder-card/placeholder-1.component';
import { AnnualRecurringChartComponent } from './annual-recurring-chart/annual-recurring-chart.component';
import { CustomerSatisfactionComponent } from './customer-statisfaction/customer-satisfaction.component';
import { ScrollbarComponent } from 'src/app/theme/shared/components/scrollbar/scrollbar.component';

@Component({
  selector: 'app-dash-sale',
  imports: [SharedModule, PlaceholderCard1Component, AnnualRecurringChartComponent, CustomerSatisfactionComponent, ScrollbarComponent],
  templateUrl: './dash-sale.component.html',
  styleUrls: ['./dash-sale.component.scss']
})
export class DashSaleComponent {
  // public method
  cards = [
    {
      background: 'bg-c-red',
      title: 'Total Profit',
      amount: '$1,783',
      icon: 'fas fa-money-bill-alt'
    },
    {
      background: 'bg-c-blue',
      title: 'Total Orders',
      amount: '15,830',
      icon: 'fas fa-database'
    },
    {
      background: 'bg-c-green',
      title: 'Average Price',
      amount: '$6,780',
      icon: 'fas fa-dollar-sign'
    },
    {
      background: 'bg-c-yellow',
      title: 'Product Sold',
      amount: '6,784',
      icon: 'fas fa-tags'
    }
  ];

  feeds = [
    {
      icon: 'icon-bell badge-light-primary',
      title: 'You have 3 pending tasks.',
      time: 'Just Now'
    },
    {
      icon: ' icon-shopping-cart badge-light-danger',
      title: 'New order received',
      time: '30 min ago'
    },
    {
      icon: 'icon-file-text badge-light-success',
      title: 'You have 3 pending tasks.',
      time: 'Just Now'
    },
    {
      icon: 'icon-bell badge-light-primary',
      title: 'You have 4 tasks Done.',
      time: '1 hours ago'
    },
    {
      icon: 'icon-file-text badge-light-success',
      title: 'You have 2 pending tasks.',
      time: 'Just Now'
    },
    {
      icon: 'icon-shopping-cart badge-light-danger',
      title: 'New order received.',
      time: '1 hours ago'
    },
    {
      icon: ' icon-shopping-cart badge-light-danger',
      title: 'New order Done',
      time: 'Just Now'
    },
    {
      icon: 'icon-file-text badge-light-success',
      title: 'You have 5 pending tasks.',
      time: '5 hours ago'
    },
    {
      icon: 'icon-bell badge-light-primary',
      title: 'You have 4 tasks Done.',
      time: '2 hours ago'
    }
  ];

  new_product = [
    {
      src: 'assets/images/widget/p1.jpg',
      name: 'HeadPhone',
      status: 'Pending',
      background: 'badge-light-warning',
      price: '$10'
    },
    {
      src: 'assets/images/widget/p2.jpg',
      name: 'Iphone 6',
      status: 'Cancel',
      background: 'badge-light-danger',
      price: '$20'
    },
    {
      src: 'assets/images/widget/p3.jpg',
      name: 'Jacket',
      status: 'Success',
      background: 'badge-light-success',
      price: '$35'
    },
    {
      src: 'assets/images/widget/p4.jpg',
      name: 'Sofa',
      status: 'Cancel',
      background: 'badge-light-danger',
      price: '$85'
    },
    {
      src: 'assets/images/widget/p2.jpg',
      name: 'Iphone 6',
      status: 'Success',
      background: 'badge-light-success',
      price: '$20'
    },
    {
      src: 'assets/images/widget/p3.jpg',
      name: 'HeadPhone',
      status: 'Pending',
      background: 'badge-light-warning',
      price: '$50'
    },
    {
      src: 'assets/images/widget/p1.jpg',
      name: 'Jacket',
      status: 'Success',
      background: 'badge-light-success',
      price: '$35'
    }
  ];
}
