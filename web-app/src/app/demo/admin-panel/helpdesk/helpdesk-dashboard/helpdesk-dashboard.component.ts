// Angular Import
import { Component } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { SupportBarChartComponent } from '../../charts/support-bar-chart/support-bar-chart.component';
import { SatisfactionChartComponent } from '../../charts/satisfaction-chart/satisfaction-chart.component';
import { ScrollbarComponent } from 'src/app/theme/shared/components/scrollbar/scrollbar.component';

@Component({
  selector: 'app-helpdesk-dashboard',
  imports: [SharedModule, SupportBarChartComponent, SatisfactionChartComponent, ScrollbarComponent],
  templateUrl: './helpdesk-dashboard.component.html',
  styleUrl: './helpdesk-dashboard.component.scss'
})
export class HelpdeskDashboardComponent {
  // public method
  socialMedia = [
    {
      name: 'Facebook Source',
      color: 'progress-c-theme',
      sourceList: [
        {
          title: 'Page Profile',
          value: 25
        },
        {
          title: 'Favorite',
          value: 85
        },
        {
          title: 'Like Story',
          value: 65
        }
      ]
    },
    {
      name: 'Twitter Source',
      color: 'progress-c-theme2',
      sourceList: [
        {
          title: 'Wall Profile',
          value: 85
        },
        {
          title: 'Favorite',
          value: 25
        },
        {
          title: 'Like Tweets',
          value: 65
        }
      ]
    }
  ];
  source = [
    {
      title: 'Facebook Source',
      progressBar: [
        {
          value: '25',
          title: 'Page Profile'
        },
        {
          value: '85',
          title: 'Favorite'
        },
        {
          value: '65',
          title: 'Like Story'
        }
      ]
    },
    {
      title: 'Twitter Source',
      progressBar: [
        {
          value: '85',
          title: 'Wall Profile'
        },
        {
          value: '25',
          title: 'Favorite'
        },
        {
          value: '65',
          title: 'Like Tweets'
        }
      ]
    }
  ];

  chartValue = [
    {
      style: 'border-right',
      value: '10',
      status: 'Open'
    },
    {
      style: 'border-right',
      value: '5',
      status: 'Running'
    },
    {
      value: '3',
      status: 'Solved'
    }
  ];

  supportChart = [
    {
      style: 'border-right',
      value: '80',
      status: 'Starred'
    },
    {
      style: 'border-right',
      value: '3',
      status: 'Reopen'
    },
    {
      value: '14+',
      status: 'Reassigned'
    }
  ];

  activities = [
    {
      title: 'Development & Update',
      color: 'b-primary',
      background: 'text-c-blue'
    },
    {
      title: 'Showcases',
      color: 'b-primary',
      background: 'text-c-blue'
    },
    {
      title: 'Miscellaneous',
      color: 'b-success',
      background: 'text-c-green'
    },
    {
      title: 'Showcases',
      color: 'b-primary',
      background: 'text-c-blue'
    },
    {
      title: 'Miscellaneous',
      color: 'b-success',
      background: 'text-c-green'
    },
    {
      title: 'Development',
      color: 'b-primary',
      background: 'text-c-green'
    },
    {
      title: 'Showcases',
      color: 'b-primary',
      background: 'text-c-blue'
    }
  ];

  cards = [
    {
      icon: 'feather icon-star-on',
      background: 'widget-primary-card',
      title: '4000 +',
      text: 'Ratings Received'
    },
    {
      icon: 'fas fa-trophy',
      background: 'widget-purple-card',
      title: '17',
      text: 'Achievements'
    }
  ];
}
