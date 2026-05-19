# 🗺️ México Geo Charts

Componentes reutilizables de **mapas geográficos de México** construidos con:

- **React 19**
- **Chart.js 4**
- **chartjs-chart-geo** (choropleth + bubbleMap)
- **chartjs-plugin-datalabels**

## 📦 Instalación

```bash
# Clonar o copiar el proyecto
npm install
npm run dev
```

### Dependencias clave

```bash
npm install chart.js chartjs-chart-geo chartjs-plugin-datalabels
```

---

## 🚀 Inicio Rápido

### 1. Registrar los controladores (UNA VEZ)

En tu archivo de entrada (`main.jsx`), importa el setup **antes** de cualquier componente:

```jsx
// main.jsx
import './config/chartSetup';  // ← IMPORTANTE: registra todos los controladores
import App from './App';
```

### 2. Usar un mapa choropleth por región

```jsx
import { MexicoChoroplethMap } from './components/MexicoChoroplethMap';
import { themes } from './config/themes';

function MiDashboard() {
  // Datos: nombre de región → valor numérico
  const datos = {
    Norte: 18.4,
    CDMX: 15.0,
    Bajío: 20.1,
    Sureste: 7.2,
    Sur: 5.0,
  };

  return (
    <MexicoChoroplethMap
      dataByRegion={datos}
      colorTheme={themes.purpleImpact}
      showLabels={true}
    />
  );
}
```

### 3. Usar un mapa choropleth por estado

```jsx
<MexicoChoroplethMap
  data={[
    { stateName: 'Nuevo León', value: 47.8 },
    { stateName: 'Jalisco', value: 44.6 },
    { stateName: 'Ciudad de México', value: 52.3 },
  ]}
  colorTheme={themes.trafficLight}
/>
```

### 4. Usar un mapa de burbujas por ciudad

```jsx
import { MexicoBubbleMap } from './components/MexicoBubbleMap';

<MexicoBubbleMap
  cities={[
    { name: 'CDMX', latitude: 19.4326, longitude: -99.1332, value: 79.1 },
    { name: 'Monterrey', latitude: 25.6866, longitude: -100.3161, value: 77.8 },
    { name: 'Guadalajara', latitude: 20.6597, longitude: -103.3496, value: 76.5 },
  ]}
  colorTheme={themes.greenRedScale}
  sizeRange={[5, 25]}
  showLabels={true}
/>
```

---

## 📊 Consumir datos desde JSON

Los componentes están diseñados para consumir JSON directamente. La estructura es:

### JSON para datos por región

```json
{
  "title": "Impacto por Región",
  "type": "region",
  "unit": "pts",
  "data": {
    "Norte": 18.4,
    "Centro": 20.1,
    "Bajío": 20.1,
    "CDMX": 15.0
  }
}
```

```jsx
import jsonData from './data/impactoRegionData.json';

<MexicoChoroplethMap
  dataByRegion={jsonData.data}
  colorTheme={themes.purpleImpact}
/>
```

### JSON para datos por estado

```json
{
  "title": "Penetración",
  "type": "state",
  "data": [
    { "stateName": "Nuevo León", "value": 47.8 },
    { "stateName": "Jalisco", "value": 44.6 }
  ]
}
```

```jsx
import jsonData from './data/penetracionData.json';

<MexicoChoroplethMap
  data={jsonData.data}
  colorTheme={themes.trafficLight}
/>
```

### JSON para ciudades (BubbleMap)

```json
{
  "title": "Fortaleza por Ciudad",
  "cities": [
    { "name": "CDMX", "latitude": 19.4326, "longitude": -99.1332, "value": 79.1 },
    { "name": "Monterrey", "latitude": 25.6866, "longitude": -100.3161, "value": 77.8 }
  ]
}
```

```jsx
import jsonData from './data/fortalezaCiudadData.json';

<MexicoBubbleMap
  cities={jsonData.cities}
  colorTheme={themes.greenRedScale}
/>
```

### Consumir desde una API

```jsx
import { useState, useEffect } from 'react';

function MiMapa() {
  const [datos, setDatos] = useState(null);

  useEffect(() => {
    fetch('https://mi-api.com/datos-region')
      .then(res => res.json())
      .then(json => setDatos(json.data));
  }, []);

  if (!datos) return <p>Cargando...</p>;

  return (
    <MexicoChoroplethMap
      dataByRegion={datos}
      colorTheme={themes.purpleImpact}
    />
  );
}
```

---

## 🗺️ Cómo el sistema identifica México y sus estados

### GeoJSON

El archivo `public/data/mexico-states.json` contiene las geometrías de los 32 estados de México en formato GeoJSON. Cada estado tiene:

```json
{
  "properties": {
    "name": "Nuevo León",      // ← Este es el campo clave
    "id": "MX-NLE",
    "CNTRY": "Mexico",
    "TYPE": "State"
  }
}
```

### Mapeo estado → región

El archivo `src/config/regionMapping.js` define qué estados pertenecen a cada región:

```js
const regionMap = {
  'Nuevo León': 'Norte',
  'Ciudad de México': 'CDMX',
  'Jalisco': 'Occidente',
  // ... 32 estados
};
```

**Regiones disponibles:**
| Región | Estados |
|--------|---------|
| **Noroeste** | Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit |
| **Norte** | Chihuahua, Coahuila, Durango, Zacatecas, Nuevo León, Tamaulipas, San Luis Potosí |
| **Occidente** | Jalisco, Colima, Michoacán, Aguascalientes |
| **Bajío** | Guanajuato, Querétaro |
| **Centro** | Hidalgo, México, Tlaxcala, Morelos, Puebla |
| **CDMX** | Ciudad de México |
| **Sur** | Guerrero, Oaxaca, Chiapas |
| **Sureste** | Veracruz, Tabasco, Campeche, Yucatán, Quintana Roo |

Para cambiar las regiones, edita `src/config/regionMapping.js`.

---

## 🎨 Personalización de Colores

### Usar un tema predefinido

```jsx
import { themes } from './config/themes';

// Temas disponibles:
themes.purpleImpact    // Morado: awareness, impacto
themes.greenRedScale   // Rojo→Verde: fortaleza, salud
themes.darkBlue        // Azul oscuro: estilo clásico
themes.trafficLight    // Semáforo: alto/medio/bajo
themes.tealGradient    // Teal/cian
themes.warmOrange      // Naranja cálido
```

### Crear un tema personalizado

```jsx
import { createCustomTheme } from './config/themes';

// Array de colores hex de menor a mayor valor
const miTema = createCustomTheme(
  ['#1a1a2e', '#16213e', '#0f3460', '#533483', '#e94560'],
  {
    quantize: 5,          // Número de buckets discretos (0 = gradiente continuo)
    missingColor: '#333', // Color para datos faltantes
    legendPosition: 'bottom-right',
  }
);

<MexicoChoroplethMap
  dataByRegion={datos}
  colorTheme={miTema}
/>
```

---

## 📋 API de Props

### `<MexicoChoroplethMap />`

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `data` | `Array<{stateName, value}>` | `null` | Datos por estado |
| `dataByRegion` | `Object<region, value>` | `null` | Datos por región |
| `colorTheme` | `object` | `themes.darkBlue` | Tema de colores |
| `title` | `string` | `''` | Título del dataset |
| `projection` | `string` | `'mercator'` | Proyección geográfica |
| `showLegend` | `boolean` | `true` | Mostrar leyenda de colores |
| `showLabels` | `boolean` | `false` | Mostrar etiquetas de región |
| `tooltipFormatter` | `function` | `null` | Formato personalizado del tooltip |
| `borderColor` | `string` | `'#0b1426'` | Color de borde entre estados |
| `borderWidth` | `number` | `1` | Ancho del borde |

### `<MexicoBubbleMap />`

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `cities` | `Array<{name, latitude, longitude, value, color?}>` | `[]` | Datos de ciudades |
| `colorTheme` | `object` | `themes.greenRedScale` | Tema de colores |
| `sizeRange` | `[min, max]` | `[4, 25]` | Rango de tamaño de burbujas (px) |
| `showLegend` | `boolean` | `true` | Mostrar leyenda de tamaños |
| `showLabels` | `boolean` | `true` | Mostrar nombres de ciudades |
| `showOutline` | `boolean` | `true` | Mostrar contorno de estados |
| `outlineBackgroundColor` | `string` | `'rgba(30,41,59,0.6)'` | Color de fondo de estados |

### `<MapCard />`

| Prop | Tipo | Descripción |
|------|------|-------------|
| `title` | `string` | Título de la tarjeta |
| `subtitle` | `string` | Subtítulo |
| `icon` | `string/node` | Icono (emoji o componente) |
| `legendItems` | `Array<{color, label}>` | Leyenda categórica |
| `legendGradient` | `{label, colors[], min, max}` | Leyenda de gradiente |
| `children` | `node` | Contenido (mapa) |

---

## 🔄 Integrar en otro proyecto

1. **Copia estos archivos** a tu proyecto:
   - `src/components/` (los 3 componentes)
   - `src/config/` (chartSetup, regionMapping, themes)
   - `src/hooks/useMexicoGeoData.js`
   - `public/data/mexico-states.json`

2. **Instala las dependencias:**
   ```bash
   npm install chart.js chartjs-chart-geo chartjs-plugin-datalabels
   ```

3. **Importa chartSetup** en tu entry point:
   ```jsx
   import './config/chartSetup';
   ```

4. **Cambia los colores** editando `themes.js`

5. **Cambia las regiones** editando `regionMapping.js`

---

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── MexicoChoroplethMap.jsx   ← Mapa de regiones/estados coloreados
│   ├── MexicoBubbleMap.jsx       ← Mapa de burbujas por ciudad
│   └── MapCard.jsx               ← Wrapper visual con título y leyenda
├── config/
│   ├── chartSetup.js             ← Registro de controladores (importar 1 vez)
│   ├── regionMapping.js          ← Diccionario estado → región
│   └── themes.js                 ← Temas de colores reutilizables
├── data/                         ← JSONs de ejemplo (dummy data)
├── hooks/
│   └── useMexicoGeoData.js       ← Hook para cargar GeoJSON
└── App.jsx                       ← Dashboard de demostración
```
