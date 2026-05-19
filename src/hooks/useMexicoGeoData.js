/**
 * useMexicoGeoData.js
 * 
 * Hook personalizado para cargar y parsear el GeoJSON de México.
 * 
 * USO:
 *   const { states, outline, loading, error } = useMexicoGeoData();
 * 
 * RETORNA:
 *   - states: Array de GeoJSON Features (32 estados)
 *   - outline: GeoJSON Feature del contorno completo de México
 *   - loading: boolean
 *   - error: string | null
 * 
 * DATOS DEL GEOJSON:
 *   Cada feature tiene:
 *   - feature.properties.name  → "Nuevo León", "Ciudad de México", etc.
 *   - feature.properties.id    → "MX-NLE", "MX-CMX", etc.
 *   - feature.geometry         → Polygon o MultiPolygon con coordenadas
 */
import { useState, useEffect } from 'react';

export function useMexicoGeoData(geoJsonUrl = '/data/mexico-states.json') {
  const [states, setStates] = useState([]);
  const [outline, setOutline] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadGeoData() {
      try {
        const response = await fetch(geoJsonUrl);
        if (!response.ok) {
          throw new Error(`Error cargando GeoJSON: HTTP ${response.status}`);
        }
        
        const geoJson = await response.json();
        
        if (cancelled) return;

        const features = geoJson.features || [];
        setStates(features);

        // Crear outline del país completo (merge de todos los estados)
        // Usamos el primer feature con type FeatureCollection como base
        const outlineFeature = {
          type: 'Feature',
          properties: { name: 'México' },
          geometry: {
            type: 'MultiPolygon',
            coordinates: features.flatMap((f) => {
              if (f.geometry.type === 'Polygon') {
                return [f.geometry.coordinates];
              } else if (f.geometry.type === 'MultiPolygon') {
                return f.geometry.coordinates;
              }
              return [];
            }),
          },
        };

        setOutline(outlineFeature);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error('Error cargando datos geográficos de México:', err);
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadGeoData();
    return () => { cancelled = true; };
  }, [geoJsonUrl]);

  return { states, outline, loading, error };
}

export default useMexicoGeoData;
