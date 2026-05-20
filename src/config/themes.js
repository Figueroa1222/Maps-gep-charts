/**
 * themes.js
 * 
 * Temas de colores predefinidos para los mapas.
 * 
 * USO:
 *   import { themes } from './themes';
 *   
 *   // Usar un tema predefinido:
 *   <MexicoChoroplethMap colorTheme={themes.purpleImpact} />
 *   
 *   // Crear un tema personalizado:
 *   const miTema = createCustomTheme(['#003366', '#0066cc', '#3399ff', '#66ccff']);
 *   <MexicoChoroplethMap colorTheme={miTema} />
 * 
 * PARA OTRO PROYECTO:
 *   Solo cambia los colores en los temas existentes o crea nuevos.
 *   Los componentes aceptan cualquier objeto con la estructura:
 *   { interpolate: fn, quantize: number, missingColor: string, legend: {} }
 */

/**
 * Interpola linealmente entre dos colores hex.
 */
function lerpColor(a, b, t) {
  const ah = parseInt(a.replace('#', ''), 16);
  const bh = parseInt(b.replace('#', ''), 16);
  
  const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff;
  const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff;
  
  const rr = Math.round(ar + (br - ar) * t);
  const rg = Math.round(ag + (bg - ag) * t);
  const rb = Math.round(ab + (bb - ab) * t);
  
  return `rgb(${rr}, ${rg}, ${rb})`;
}

/**
 * Crea una función de interpolación a partir de un array de colores.
 * @param {string[]} colors - Array de colores hex, de menor a mayor valor
 * @returns {function} - Función que recibe un valor 0-1 y retorna un color
 */
function createInterpolator(colors) {
  return (value) => {
    if (colors.length === 1) return colors[0];
    const t = Math.max(0, Math.min(1, value));
    const segment = t * (colors.length - 1);
    const i = Math.floor(segment);
    const f = segment - i;
    
    if (i >= colors.length - 1) return colors[colors.length - 1];
    return lerpColor(colors[i], colors[i + 1], f);
  };
}

/**
 * Crea un tema personalizado a partir de un array de colores.
 * @param {string[]} colors - Colores del gradiente (de menor a mayor valor)
 * @param {object} options - Opciones adicionales
 * @returns {object} - Tema compatible con los componentes de mapa
 */
export function createCustomTheme(colors, options = {}) {
  return {
    interpolate: createInterpolator(colors),
    quantize: options.quantize || 0,
    missingColor: options.missingColor || 'rgba(30, 41, 59, 0.5)',
    legend: {
      position: options.legendPosition || 'bottom-right',
      align: options.legendAlign || 'right',
    },
    ...options,
  };
}

/**
 * Temas predefinidos
 */
export const themes = {
  /**
   * Gradiente azul — ideal para impacto, awareness, métricas de negocio
   * Bajo = azul claro, Alto = azul oscuro (Brand Booster palette)
   */
  blueImpact: createCustomTheme(
    ['#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1e3a8a'],
    { quantize: 5 }
  ),

  /**
   * Escala rojo → amarillo → verde — ideal para índices de fortaleza
   * Bajo = rojo, Medio = amarillo, Alto = verde
   */
  greenRedScale: createCustomTheme(
    ['#dc2626', '#ea580c', '#eab308', '#84cc16', '#10b981', '#047857'],
    { quantize: 6 }
  ),

  /**
   * Escala azul oscuro — estilo similar al ejemplo de chartjs-chart-geo
   * Bajo = azul claro, Alto = azul oscuro
   */
  darkBlue: createCustomTheme(
    ['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1e3a8a'],
    { quantize: 5 }
  ),

  /**
   * Semáforo (3 niveles) — ideal para penetración, estados categóricos
   * Bajo = rojo, Medio = ámbar, Alto = verde
   */
  trafficLight: createCustomTheme(
    ['#ef4444', '#f59e0b', '#10b981'],
    { quantize: 3 }
  ),

  /**
   * Tema cian/teal — alternativa fresca
   */
  tealGradient: createCustomTheme(
    ['#ccfbf1', '#5eead4', '#14b8a6', '#0d9488', '#0f766e', '#134e4a'],
    { quantize: 5 }
  ),

  /**
   * Tema naranja/cálido
   */
  warmOrange: createCustomTheme(
    ['#fff7ed', '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#c2410c'],
    { quantize: 5 }
  ),

  /**
   * Quick Wins — colores categóricos por highlight
   * Uso especial: cada color asignado a estados específicos
   */
  quickWinsHighlight: {
    colors: {
      green: '#10b981',
      purple: '#a855f7',
      orange: '#f59e0b',
      base: 'rgba(30, 58, 138, 0.4)',
    },
    borderColor: '#1e3a8a',
  },
};

export default themes;
