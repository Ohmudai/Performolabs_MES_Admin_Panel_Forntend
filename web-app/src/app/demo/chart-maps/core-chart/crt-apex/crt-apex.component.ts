// angular import
import { Component, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { ThemeService } from 'src/app/theme/shared/service/customs-theme.service';
import { ChartDB } from 'src/app/fack-db/chartData';

// third party
import { NgApexchartsModule, ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-apex-chart',
  imports: [CommonModule, SharedModule, NgApexchartsModule],
  templateUrl: './crt-apex.component.html',
  styleUrls: ['./crt-apex.component.scss']
})
export class ApexChartComponent {
  private themeService = inject(ThemeService);

  // private props
  barChart!: ApexOptions;
  barStackedChart!: ApexOptions;
  barHorizontalChart!: ApexOptions;
  barHStackChart!: ApexOptions;
  pieChart!: ApexOptions;
  donutChart!: ApexOptions;
  radialChart!: ApexOptions;
  customsAngleChart!: ApexOptions;
  lineChart!: ApexOptions;
  realTimeChart!: ApexOptions;
  areaChart!: ApexOptions;
  dateTimeChart!: ApexOptions;
  mixedChart!: ApexOptions;
  lineAreaChart!: ApexOptions;
  candlestickChart!: ApexOptions;
  bubbleChart!: ApexOptions;
  bubble3DChart!: ApexOptions;
  scatterChart!: ApexOptions;
  scatterDateTimeChart!: ApexOptions;
  heatmapChart!: ApexOptions;
  heatmapRoundedChart!: ApexOptions;

  // eslint-disable-next-line
  chartDB: any;

  preset = ['#0e9e4a', '#4099ff', '#FF5370'];
  customs_color = ['#0050B3', '#4099ff', '#52C41A', '#FF4D4F'];
  pie_color = ['#0050B3', '#4099ff', '#52C41A', '#FF4D4F', '#FAAD14'];
  line_colors = ['#0050B3'];
  area_colors = ['#0050B3', '#4099ff'];

  constructor() {
    effect(() => {
      this.isDarkTheme(this.themeService.isDarkTheme());
    });
    this.chartDB = ChartDB;

    // Grouping assignments in a block
    {
      const {
        barChart,
        bubbleChart,
        bubble3DChart,
        scatterChart,
        scatterDateTimeChart,
        heatmapChart,
        heatmapRoundedChart,
        lineAreaChart,
        candlestickChart,
        barStackedChart,
        barHorizontalChart,
        barHStackChart,
        pieChart,
        donutChart,
        radialChart,
        customsAngleChart,
        lineChart,
        realTimeChart,
        areaChart,
        dateTimeChart,
        mixedChart
      } = this.chartDB;

      this.barChart = barChart;
      this.barStackedChart = barStackedChart;
      this.barHorizontalChart = barHorizontalChart;
      this.barHStackChart = barHStackChart;
      this.pieChart = pieChart;
      this.donutChart = donutChart;
      this.radialChart = radialChart;
      this.customsAngleChart = customsAngleChart;
      this.lineChart = lineChart;
      this.realTimeChart = realTimeChart;
      this.areaChart = areaChart;
      this.dateTimeChart = dateTimeChart;
      this.mixedChart = mixedChart;
      this.lineAreaChart = lineAreaChart;
      this.candlestickChart = candlestickChart;
      this.bubbleChart = bubbleChart;
      this.bubble3DChart = bubble3DChart;
      this.scatterChart = scatterChart;
      this.scatterDateTimeChart = scatterDateTimeChart;
      this.heatmapChart = heatmapChart;
      this.heatmapRoundedChart = heatmapRoundedChart;
    }
  }

  // private method
  private isDarkTheme(isDark: string) {
    const tooltipTheme = isDark === 'dark' ? 'dark' : 'light';
    const tooltip = { theme: tooltipTheme };

    this.barChart = { ...this.barChart, tooltip };
    this.barStackedChart = { ...this.barStackedChart, tooltip };
    this.barHorizontalChart = { ...this.barHorizontalChart, tooltip };
    this.barHStackChart = { ...this.barHStackChart, tooltip };
    this.lineChart = { ...this.lineChart, tooltip };
    this.realTimeChart = { ...this.realTimeChart, tooltip };
    this.areaChart = { ...this.areaChart, tooltip };
    this.dateTimeChart = { ...this.dateTimeChart, tooltip };
    this.mixedChart = { ...this.mixedChart, tooltip };
    this.lineAreaChart = { ...this.lineAreaChart, tooltip };
    this.candlestickChart = { ...this.candlestickChart, tooltip };
    this.bubbleChart = { ...this.bubbleChart, tooltip };
    this.bubble3DChart = { ...this.bubble3DChart, tooltip };
    this.scatterChart = { ...this.scatterChart, tooltip };
    this.scatterDateTimeChart = { ...this.scatterDateTimeChart, tooltip };
    this.heatmapChart = { ...this.heatmapChart, tooltip };
    this.heatmapRoundedChart = { ...this.heatmapRoundedChart, tooltip };
  }
}
