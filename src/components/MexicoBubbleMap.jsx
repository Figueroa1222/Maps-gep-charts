/**
 * MexicoBubbleMap.jsx
 * 
 * Componente reutilizable de mapa de burbujas de México.
 * Muestra marcadores/burbujas sobre ciudades con tamaño proporcional al valor.
 * 
 * USO:
 *   <MexicoBubbleMap
 *     cities={[
 *       { name: 'CDMX', latitude: 19.4326, longitude: -99.1332, value: 79.1 },
 *       { name: 'Monterrey', latitude: 25.6866, longitude: -100.3161, value: 77.8 },
 *     ]}
 *     colorTheme={themes.greenRedScale}
 *     sizeRange={[5, 25]}
 *     showLabels={true}
 *   />
 * 
 * DATOS DESDE JSON:
 *   const resp = await fetch('/api/ciudades.json');
 *   const { cities } = await resp.json();
 *   <MexicoBubbleMap cities={cities} />
 */
import React, { useRef, useEffect } from 'react';
import { Chart } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { useMexicoGeoData } from '../hooks/useMexicoGeoData';
import { themes } from '../config/themes';

export function MexicoBubbleMap({
  cities = [],
  colorTheme = themes.greenRedScale,
  sizeRange = [4, 25],
  title = '',
  projection = 'mercator',
  showLegend = true,
  showLabels = true,
  showOutline = true,
  outlineBackgroundColor = 'rgba(30, 42, 58, 0.6)',
  outlineBorderColor = '#1a2332',
  outlineBorderWidth = 1.5,
  bubbleBorderColor = 'rgba(255, 255, 255, 0.9)',
  bubbleBorderWidth = 1.5,
  width = null,
  height = null,
  className = '',
}) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const { states, outline, loading, error } = useMexicoGeoData();

  useEffect(() => {
    if (loading || error || !canvasRef.current || !cities.length || !states.length || !outline) return;

    // Destroy previous chart instance 
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    // Calculate min/max for color scale
    const values = cities.map((c) => c.value);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);

    // Assign color based on normalized value
    const backgroundColors = cities.map((city) => {
      if (city.color) return city.color;
      const normalized = maxVal > minVal ? (city.value - minVal) / (maxVal - minVal) : 0.5;
      return colorTheme.interpolate(normalized);
    });

    const chartData = {
      labels: cities.map((c) => c.name),
      datasets: [{
        label: title || 'Ciudades',
        outline: states,
        showOutline: showOutline,
        outlineBackgroundColor: outlineBackgroundColor,
        outlineBorderColor: outlineBorderColor,
        outlineBorderWidth: outlineBorderWidth,
        backgroundColor: backgroundColors,
        borderColor: bubbleBorderColor,
        borderWidth: bubbleBorderWidth,
        data: cities.map((city) => ({
          latitude: city.latitude,
          longitude: city.longitude,
          value: city.value,
        })),
      }],
    };

    const ctx = canvasRef.current.getContext('2d');

    try {
      // Build plugins config — only include datalabels when needed
      const pluginsConfig = {
        legend: { display: false },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => {
              const city = cities[context.dataIndex];
              if (!city) return '';
              return `${city.name}: ${city.value}`;
            },
          },
        },
      };

      if (showLabels) {
        pluginsConfig.datalabels = {
          display: true,
          formatter: (value, context) => {
            const city = cities[context.dataIndex];
            return city ? `${city.name}\n${city.value}` : '';
          },
          color: '#f1f5f9',
          font: {
            size: 10,
            weight: 'bold',
            family: "'Inter', sans-serif",
          },
          anchor: 'end',
          align: 'top',
          offset: 4,
          textAlign: 'center',
        };
      }

      chartRef.current = new Chart(ctx, {
        type: 'bubbleMap',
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
            size: {
              axis: 'x',
              size: sizeRange,
              legend: showLegend
                ? {
                    position: 'bottom-right',
                    align: 'right',
                  }
                : { display: false },
            },
          },
          plugins: pluginsConfig,
        },
      });
    } catch (err) {
      console.error('Error creating BubbleMap chart:', err);
    }

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [loading, error, states, outline, cities, colorTheme, projection, sizeRange, showLegend, showLabels, showOutline, outlineBackgroundColor, outlineBorderColor, outlineBorderWidth, bubbleBorderColor, bubbleBorderWidth, title]);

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
    <div className={`mexico-map-container ${className}`} style={width ? { width, height } : undefined}>
      <canvas ref={canvasRef} />
    </div>
  );
}

export default MexicoBubbleMap;
