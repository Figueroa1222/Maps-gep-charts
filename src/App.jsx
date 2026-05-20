/**
 * App.jsx
 * 
 * Dashboard de demostración con 6 mapas de México.
 * Muestra cómo consumir datos JSON con los componentes de mapa.
 */
import React from 'react';
import './App.css';

// Componentes de mapa
import { MexicoChoroplethMap } from './components/MexicoChoroplethMap';
import { MexicoBubbleMap } from './components/MexicoBubbleMap';
import { MapCard } from './components/MapCard';

// Temas de colores
import { themes } from './config/themes';

// Datos dummy (JSON)
import impactoData from './data/impactoRegionData.json';
import fortalezaRegionData from './data/fortalezaRegionData.json';
import fortalezaCiudadData from './data/fortalezaCiudadData.json';
import awarenessData from './data/awarenessData.json';
import penetracionData from './data/penetracionData.json';
import quickWinsData from './data/quickWinsData.json';

// Stable reference — defined outside component to avoid re-renders
const penetracionTooltip = ({ stateName, value }) => `${stateName}: ${value}%`;

function App() {
  return (
    <div className="dashboard">
      {/* ===== HEADER ===== */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">
          Módulo de Inteligencia Geoespacial
        </h1>
        <p className="dashboard-subtitle">
          Componentes reutilizables de mapas de México · React 19 + Chart.js + chartjs-chart-geo
        </p>
      </header>

      {/* ===== GRID DE MAPAS ===== */}
      <div className="dashboard-grid">

        {/* ========================================
            1. QUICK WINS — Mapa con highlights
        ======================================== */}
        <MapCard
          title="Quick Wins – Acciones de Impacto Inmediato"
          subtitle="Zonas prioritarias de inversión"
          icon=""
          legendItems={quickWinsData.highlights.map(h => ({
            color: h.color,
            label: `${h.label}: ${h.value}`
          }))}
        >
          <div className="quick-wins-layout">
            <MexicoChoroplethMap
              data={buildQuickWinsStateData(quickWinsData)}
              colorTheme={themes.darkBlue}
              showLegend={false}
              borderColor="#152238"
            />
            <div className="quick-wins-sidebar">
              {quickWinsData.highlights.map((item, i) => (
                <div key={i} className="quick-win-item">
                  <div
                    className="quick-win-icon"
                    style={{ backgroundColor: `${item.color}20`, border: `1px solid ${item.color}` }}
                  >
                    {i === 0 ? '▲' : i === 1 ? '■' : '●'}
                  </div>
                  <div className="quick-win-info">
                    <div className="quick-win-desc">{item.description}</div>
                    <div className="quick-win-meta">
                      <span
                        className="quick-win-tag"
                        style={{ backgroundColor: item.tagColor }}
                      >
                        {item.tag}
                      </span>
                      <span className="quick-win-value" style={{ color: item.color }}>
                        {item.value}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MapCard>

        {/* ========================================
            2. IMPACTO POR REGIÓN — Choropleth morado
        ======================================== */}
        <MapCard
          title={impactoData.title}
          subtitle={impactoData.subtitle}
          icon=""
          legendGradient={{
            label: `Incremento (${impactoData.unit})`,
            colors: ['#dbeafe', '#60a5fa', '#3b82f6', '#1e3a8a'],
            min: '0',
            max: '20+',
          }}
        >
          <MexicoChoroplethMap
            dataByRegion={impactoData.data}
            colorTheme={themes.blueImpact}
            showLabels={true}
            borderColor="#0f1923"
          />
        </MapCard>

        {/* ========================================
            3. FORTALEZA POR CIUDAD — BubbleMap
        ======================================== */}
        <MapCard
          title={fortalezaCiudadData.title}
          subtitle={fortalezaCiudadData.subtitle}
          icon=""
          legendGradient={{
            label: 'Índice de Fortaleza',
            colors: ['#dc2626', '#ea580c', '#eab308', '#10b981', '#047857'],
            min: '0',
            max: '100',
          }}
        >
          <MexicoBubbleMap
            cities={fortalezaCiudadData.cities}
            colorTheme={themes.greenRedScale}
            sizeRange={[5, 22]}
            showLabels={true}
            outlineBackgroundColor="rgba(21, 34, 56, 0.4)"
            outlineBorderColor="#0d1b2a"
          />
        </MapCard>

        {/* ========================================
            4. FORTALEZA DE MARCA POR REGIÓN
        ======================================== */}
        <MapCard
          title={fortalezaRegionData.title}
          subtitle={fortalezaRegionData.subtitle}
          icon=""
          legendGradient={{
            label: 'Índice de Fortaleza de Marca',
            colors: ['#dc2626', '#ea580c', '#eab308', '#84cc16', '#047857'],
            min: '0',
            max: '100',
          }}
        >
          <MexicoChoroplethMap
            dataByRegion={fortalezaRegionData.data}
            colorTheme={themes.greenRedScale}
            showLabels={true}
            borderColor="#0f1923"
          />
        </MapCard>

        {/* ========================================
            5. PENETRACIÓN POR ESTADO
        ======================================== */}
        <MapCard
          title={penetracionData.title}
          subtitle={penetracionData.subtitle}
          icon=""
          headerRight={
            <div className="badge">
              <span className="badge-dot" style={{ backgroundColor: '#10b981' }} /> Alta
              <span className="badge-dot" style={{ backgroundColor: '#f59e0b' }} /> Media
              <span className="badge-dot" style={{ backgroundColor: '#ef4444' }} /> Baja
            </div>
          }
        >
          <MexicoChoroplethMap
            data={penetracionData.data}
            colorTheme={themes.trafficLight}
            showLegend={false}
            tooltipFormatter={penetracionTooltip}
          />
        </MapCard>

        {/* ========================================
            6. AWARENESS POR REGIÓN
        ======================================== */}
        <MapCard
          title={awarenessData.title}
          subtitle={awarenessData.subtitle}
          icon=""
          legendItems={[
            { color: '#1e3a8a', label: '90-100%' },
            { color: '#2563eb', label: '75-89%' },
            { color: '#3b82f6', label: '60-74%' },
            { color: '#60a5fa', label: '40-59%' },
            { color: '#bfdbfe', label: '<40%' },
          ]}
        >
          <MexicoChoroplethMap
            dataByRegion={awarenessData.data}
            colorTheme={themes.blueImpact}
            showLegend={false}
            borderColor="#152238"
          />
        </MapCard>

      </div>
    </div>
  );
}

/**
 * Helper: Convierte quickWinsData en datos por estado para choropleth.
 * Los estados en highlights se colorean con sus colores,
 * el resto recibe un valor bajo para el color base.
 */
function buildQuickWinsStateData(qwData) {
  const stateData = [];
  const highlightStates = new Set();

  // Estados destacados con valores altos
  qwData.highlights.forEach((h, index) => {
    h.states.forEach((stateName) => {
      highlightStates.add(stateName);
      stateData.push({
        stateName,
        value: 8 + index * 2, // Valores altos para colores destacados
      });
    });
  });

  // Los demás estados no tienen datos, se les asigna valor bajo
  // (se pintarán con el color más bajo del tema)
  return stateData;
}

export default App;
