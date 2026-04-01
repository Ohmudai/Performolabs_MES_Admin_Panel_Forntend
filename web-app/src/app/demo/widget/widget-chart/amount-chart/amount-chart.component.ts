// angular import
import { Component, input, OnInit } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

// third party
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-amount-chart',
  imports: [SharedModule, NgApexchartsModule],
  templateUrl: './amount-chart.component.html',
  styleUrl: './amount-chart.component.scss'
})
export class AmountChartComponent implements OnInit {
  bgColor = input.required<string>();
  data = input.required<number[]>();
  values = input.required<string>();
  icons = input.required<string>();
  title = input.required<string>();

  chartOptions!: Partial<ApexOptions>;

  ngOnInit() {
    this.chartOptions = {
      chart: {
        type: 'area',
        height: 90,
        sparkline: {
          enabled: true
        }
      },
      dataLabels: {
        enabled: false
      },
      colors: ['#fff'],
      fill: {
        type: 'solid',
        opacity: 1
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      series: [
        {
          name: 'series1',
          data: this.data()
        }
      ],
      yaxis: {
        min: 0,
        max: 80
      },
      tooltip: {
        fixed: {
          enabled: false
        },
        x: {
          show: false
        },

        marker: {
          show: false
        }
      },
      theme: {
        mode: 'light'
      }
    };
  }
}
