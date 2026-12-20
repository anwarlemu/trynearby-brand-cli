export type LineSeries = { label: string, points: Array<{ t: number, v: number }> }
/**
 * <tn-line-chart>

 */
export declare class LineChart extends HTMLElement {
  heading: string;
  series: LineSeries[];
  format: (value: number) => string;
  formatAxis: (value: number) => string;
  formatTime: (t: number) => string;
  bare: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-line-chart': LineChart;
  }
}
