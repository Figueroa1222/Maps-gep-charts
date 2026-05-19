/**
 * regionMapping.js
 * 
 * Diccionario que mapea cada estado de México a su región comercial.
 * 
 * USO:
 *   import { regionMap, getStatesByRegion, regions } from './regionMapping';
 *   
 *   // Obtener la región de un estado:
 *   regionMap['Nuevo León'] // → 'Norte'
 *   
 *   // Obtener todos los estados de una región:
 *   getStatesByRegion('Norte') // → ['Chihuahua', 'Coahuila', ...]
 *   
 *   // Listar todas las regiones:
 *   regions // → ['Noroeste', 'Norte', 'Occidente', ...]
 * 
 * PERSONALIZACIÓN:
 *   Para cambiar la agrupación de regiones en otro proyecto,
 *   simplemente modifica este objeto. Los componentes de mapa
 *   lo usarán automáticamente.
 */

export const regionMap = {
  // Noroeste
  'Baja California': 'Noroeste',
  'Baja California Sur': 'Noroeste',
  'Sonora': 'Noroeste',
  'Sinaloa': 'Noroeste',
  'Nayarit': 'Noroeste',

  // Norte
  'Chihuahua': 'Norte',
  'Coahuila': 'Norte',
  'Durango': 'Norte',
  'Zacatecas': 'Norte',
  'Nuevo León': 'Norte',
  'Tamaulipas': 'Norte',
  'San Luis Potosí': 'Norte',

  // Occidente
  'Jalisco': 'Occidente',
  'Colima': 'Occidente',
  'Michoacán': 'Occidente',
  'Aguascalientes': 'Occidente',

  // Bajío
  'Guanajuato': 'Bajío',
  'Querétaro': 'Bajío',

  // Centro
  'Hidalgo': 'Centro',
  'México': 'Centro',
  'Tlaxcala': 'Centro',
  'Morelos': 'Centro',
  'Puebla': 'Centro',

  // CDMX
  'Ciudad de México': 'CDMX',

  // Sur
  'Guerrero': 'Sur',
  'Oaxaca': 'Sur',
  'Chiapas': 'Sur',

  // Sureste
  'Veracruz': 'Sureste',
  'Tabasco': 'Sureste',
  'Campeche': 'Sureste',
  'Yucatán': 'Sureste',
  'Quintana Roo': 'Sureste',
};

/**
 * Obtiene todos los estados que pertenecen a una región.
 * @param {string} region - Nombre de la región
 * @returns {string[]} - Array de nombres de estados
 */
export const getStatesByRegion = (region) => {
  return Object.entries(regionMap)
    .filter(([, r]) => r === region)
    .map(([state]) => state);
};

/**
 * Lista de todas las regiones únicas.
 */
export const regions = [...new Set(Object.values(regionMap))];

/**
 * Obtiene la región de un estado dado.
 * Intenta match exacto primero, luego busca en variaciones comunes.
 * @param {string} stateName - Nombre del estado del GeoJSON
 * @returns {string} - Nombre de la región o 'Sin región'
 */
export const getRegionForState = (stateName) => {
  if (regionMap[stateName]) return regionMap[stateName];
  
  // Variaciones comunes en GeoJSON de distintas fuentes
  const aliases = {
    'Michoacán de Ocampo': 'Michoacán',
    'Veracruz de Ignacio de la Llave': 'Veracruz',
    'Coahuila de Zaragoza': 'Coahuila',
    'Estado de México': 'México',
    'Distrito Federal': 'Ciudad de México',
    'Querétaro de Arteaga': 'Querétaro',
  };
  
  const canonical = aliases[stateName] || stateName;
  return regionMap[canonical] || 'Sin región';
};
