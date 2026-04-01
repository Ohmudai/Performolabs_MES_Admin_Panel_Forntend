// angular import
import { Component } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { InvoiceChartComponent } from '../../charts/invoice-chart/invoice-chart.component';
import { TotalExpensesChartComponent } from '../../charts/total-expenses-chart/total-expenses-chart.component';

@Component({
  selector: 'app-invoice-dashboard',
  imports: [SharedModule, InvoiceChartComponent, TotalExpensesChartComponent],
  templateUrl: './invoice-dashboard.component.html',
  styleUrl: './invoice-dashboard.component.scss'
})
export class InvoiceDashboardComponent {
  // public method
  invoiceCard = [
    {
      title: 'All Invoices',
      icon: 'icon-file-text',
      background: 'bg-primary'
    },
    {
      title: 'Reports',
      icon: 'icon-clipboard',
      background: 'bg-info'
    },
    {
      title: 'Paid',
      icon: 'icon-credit-card',
      background: 'bg-success'
    },
    {
      title: 'Pending',
      icon: 'icon-wind',
      background: 'bg-warning'
    },
    {
      title: 'Cancelled',
      icon: 'icon-x-circle',
      background: 'bg-danger'
    },
    {
      title: 'Draft',
      icon: 'icon-briefcase',
      background: 'bg-primary'
    }
  ];

  UserList = [
    {
      avatar: 'assets/images/user/avatar-1.jpg',
      name: 'David Jones',
      value: '$329.20',
      time: '5 min ago'
    },
    {
      avatar: 'assets/images/user/avatar-2.jpg',
      name: 'Jenny Jones',
      value: '$182.89',
      time: '1 day ago'
    },
    {
      avatar: 'assets/images/user/avatar-3.jpg',
      name: 'Harry Ben',
      value: '3 week ago',
      time: '5 min ago'
    },
    {
      avatar: 'assets/images/user/avatar-5.jpg',
      name: 'Jenifer Vintage',
      value: '$182.89',
      time: '3 week ago'
    },
    {
      avatar: 'assets/images/user/avatar-4.jpg',
      name: 'Stebin Ben',
      value: '3 week ago',
      time: '1 month ago'
    }
  ];

  notificationList = [
    {
      title: 'Johnny sent you an invoice billed',
      link: true,
      linkValue: '$1,000',
      date: '2 August',
      icon: 'icon-download',
      background: 'bg-light-success',
      text: false
    },
    {
      title: 'Sent an invoice to Aida Bugg amount of',
      link: true,
      linkValue: '$200',
      date: '7 hours ago',
      icon: 'icon-file-text',
      background: 'bg-light-primary',
      text: false
    },
    {
      title: 'There was a failure to your setup',
      link: false,
      date: '5 hours ago',
      icon: 'icon-settings',
      background: 'bg-light-danger',
      text: false
    },
    {
      title: 'Cristina danny invited to you join Meetingp',
      link: false,
      date: '6 hours ago',
      background: 'bg-light-primary',
      text: true
    },
    {
      title: 'Cristina danny invited to you join Meetingp',
      link: false,
      date: '5 hours ago',
      background: 'bg-light-primary',
      text: true
    }
  ];
}
