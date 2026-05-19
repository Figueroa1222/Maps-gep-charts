/**
 * chartSetup.js
 * 
 * Registro centralizado de todos los controladores, elementos y plugins
 * necesarios para chartjs-chart-geo.
 * 
 * IMPORTANTE: Importar este archivo UNA VEZ en el entry point (main.jsx)
 * antes de usar cualquier componente de mapa.
 */
import { Chart, PointElement, Tooltip } from 'chart.js';
import {
  ChoroplethController,
  BubbleMapController,
  GeoFeature,
  ColorScale,
  SizeScale,
  ProjectionScale,
} from 'chartjs-chart-geo';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(
  PointElement,
  Tooltip,
  ChoroplethController,
  BubbleMapController,
  GeoFeature,
  ColorScale,
  SizeScale,
  ProjectionScale,
  ChartDataLabels
);

export default Chart;
