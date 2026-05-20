/**
 * MexicoChoroplethMap.jsx
 * 
 * Componente reutilizable de mapa choropleth de México.
 * Renderiza estados coloreados según valores numéricos.
 * 
 * MODOS DE USO:
 * 
 * 1. Datos por ESTADO:
 *    <MexicoChoroplethMap
 *      data={[
 *        { stateName: 'Nuevo León', value: 18.4 },
 *        { stateName: 'Jalisco', value: 11.3 },
 *      ]}
 *      colorTheme={themes.purpleImpact}
 *    />
 * 
 * 2. Datos por REGIÓN (se mapea automáticamente a estados):
 *    <MexicoChoroplethMap
 *      dataByRegion={{ Norte: 18.4, CDMX: 15.0, Sur: 5.0 }}
 *      colorTheme={themes.purpleImpact}
 *    />
 * 
 * 3. Datos desde JSON externo:
 *    const response = await fetch('/api/mi-data.json');
 *    const jsonData = await response.json();
 *    <MexicoChoroplethMap dataByRegion={jsonData.data} />
 */
import React, { useRef, useEffect } from 'react';
import { Chart } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { useMexicoGeoData } from '../hooks/useMexicoGeoData';
import { getRegionForState } from '../config/regionMapping';
import { themes } from '../config/themes';

export function MexicoChoroplethMap({
  data = null,
  dataByRegion = null,
  colorTheme = themes.darkBlue,
  title = '',
  projection = 'mercator',
  showLegend = true,
  showLabels = false,
  tooltipFormatter = null,
  regionLabels = null,
  borderColor = '#1e2a3a',
  borderWidth = 1,
  showOutline = true,
  className = '',
}) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const { states, outline, loading, error } = useMexicoGeoData();

  useEffect(() => {
    if (loading || error || !canvasRef.current || !states.length || !outline) return;

    // Destroy previous chart instance
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    // Build state values
    const stateValues = {};

    if (dataByRegion) {
      states.forEach((feature) => {
        const stateName = feature.properties.name || feature.properties.NAME_1;
        const region = getRegionForState(stateName);
        const value = dataByRegion[region];
        stateValues[stateName] = value !== undefined ? value : 0;
      });
    } else if (data) {
      // Index state data by name
      const dataMap = {};
      data.forEach((d) => { dataMap[d.stateName] = d.value; });
      states.forEach((feature) => {
        const stateName = feature.properties.name || feature.properties.NAME_1;
        stateValues[stateName] = dataMap[stateName] !== undefined ? dataMap[stateName] : 0;
      });
    }

    // Build chart data
    const chartData = {
      labels: states.map((f) => f.properties.name || f.properties.NAME_1),
      datasets: [{
        label: title || 'Datos',
        outline: outline,
        showOutline: showOutline,
        data: states.map((feature) => {
          const stateName = feature.properties.name || feature.properties.NAME_1;
          return {
            feature,
            value: stateValues[stateName] || 0,
          };
        }),
        borderColor: borderColor,
        borderWidth: borderWidth,
      }],
    };

    // Datalabels config for regions
    let datalabelsConfig = { display: false };

    if (showLabels && dataByRegion) {
      // Pre-compute which dataIndex should show a label (first state per region)
      const labelIndices = new Set();
      const seenRegions = new Set();
      states.forEach((feature, idx) => {
        const stateName = feature.properties.name || feature.properties.NAME_1;
        const region = getRegionForState(stateName);
        if (!seenRegions.has(region)) {
          seenRegions.add(region);
          labelIndices.add(idx);
        }
      });

      datalabelsConfig = {
        display: (context) => labelIndices.has(context.dataIndex),
        formatter: (value, context) => {
          const feature = context.dataset.data[context.dataIndex]?.feature;
          if (!feature) return '';
          const stateName = feature.properties.name || feature.properties.NAME_1;
          const region = getRegionForState(stateName);
          const val = dataByRegion[region];
          return val !== undefined ? `${region}\n${val}` : region;
        },
        color: '#ffffff',
        font: { size: 10, weight: 'bold', family: "'Inter', sans-serif" },
        textAlign: 'center',
      };
    }

    const ctx = canvasRef.current.getContext('2d');

    try {
      // Build plugins config — only include datalabels when needed
      const pluginsConfig = {
        legend: { display: false },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => {
              const feature = context.raw?.feature;
              if (!feature) return '';
              const stateName = feature.properties.name || feature.properties.NAME_1;
              const value = context.raw?.value;
              const region = getRegionForState(stateName);

              if (tooltipFormatter) {
                return tooltipFormatter({ stateName, value, region });
              }

              return dataByRegion
                ? `${stateName} (${region}): ${value}`
                : `${stateName}: ${value}`;
            },
          },
        },
      };

      // Only add datalabels config when the plugin is actually loaded
      if (showLabels) {
        pluginsConfig.datalabels = datalabelsConfig;
      }

      chartRef.current = new Chart(ctx, {
        type: 'choropleth',
        data: chartData,
        plugins: showLabels ? [ChartDataLabels] : [],
        options: {
          responsive: true,
          maintainAspectRatio: true,
          aspectRatio: 1.6,
          resizeDelay: 200,
          animation: false,
          scales: {
            projection: {
              axis: 'x',
              projection: projection,
            },
            color: {
              axis: 'x',
              display: showLegend,
              interpolate: colorTheme.interpolate,
              quantize: colorTheme.quantize || 0,
              legend: showLegend
                ? {
                    position: colorTheme.legend?.position || 'bottom-right',
                    align: colorTheme.legend?.align || 'right',
                  }
                : false,
            },
          },
          plugins: pluginsConfig,
        },
      });
    } catch (err) {
      console.error('Error creating Choropleth chart:', err);
    }

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [loading, error, states, outline, data, dataByRegion, colorTheme, title, projection, showLegend, showLabels, tooltipFormatter, regionLabels, borderColor, borderWidth, showOutline]);

  if (loading) {
    return (
      <div className={`mexico-map-loading ${className}`}>
        <div className="mexico-map-spinner"></div>
        <p>Cargando mapa de México...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`mexico-map-error ${className}`}>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className={`mexico-map-container ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}

export default MexicoChoroplethMap;
