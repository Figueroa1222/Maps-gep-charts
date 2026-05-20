/**
 * MapCard.jsx
 * 
 * Componente wrapper visual para los mapas.
 * Agrega título, subtítulo, leyenda personalizada y estilos premium.
 * 
 * USO:
 *   <MapCard
 *     title="Impacto por Región"
 *     subtitle="Incremento proyectado en Power Index"
 *     legendItems={[
 *       { color: '#7e22ce', label: '20+ pts' },
 *       { color: '#a855f7', label: '10-19 pts' },
 *     ]}
 *   >
 *     <MexicoChoroplethMap ... />
 *   </MapCard>
 */
import React from 'react';

export function MapCard({
  title = '',
  subtitle = '',
  icon = null,
  legendItems = null,
  legendGradient = null,
  headerRight = null,
  children,
  className = '',
}) {
  return (
    <div className={`map-card ${className}`}>
      {/* Header */}
      <div className="map-card-header">
        <div className="map-card-header-left">
          {icon && icon.length > 0 && <span className="map-card-icon">{icon}</span>}
          <div>
            {title && <h3 className="map-card-title">{title}</h3>}
            {subtitle && <p className="map-card-subtitle">{subtitle}</p>}
          </div>
        </div>
        {headerRight && (
          <div className="map-card-header-right">{headerRight}</div>
        )}
      </div>

      {/* Legend */}
      {legendItems && (
        <div className="map-card-legend">
          {legendItems.map((item, i) => (
            <div key={i} className="map-card-legend-item">
              <div
                className="map-card-legend-swatch"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Gradient Legend */}
      {legendGradient && (
        <div className="map-card-gradient-legend">
          <span className="map-card-gradient-label">{legendGradient.label}</span>
          <div className="map-card-gradient-bar-wrapper">
            <div
              className="map-card-gradient-bar"
              style={{
                background: `linear-gradient(to right, ${legendGradient.colors.join(', ')})`,
              }}
            />
            <div className="map-card-gradient-ticks">
              <span>{legendGradient.min}</span>
              <span>{legendGradient.max}</span>
            </div>
          </div>
        </div>
      )}

      {/* Map Content */}
      <div className="map-card-body">
        {children}
      </div>
    </div>
  );
}

export default MapCard;
