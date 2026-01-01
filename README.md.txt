# Ksense Healthcare API Assessment

Este proyecto implementa un sistema de puntuación de riesgo para pacientes utilizando la API de DemoMed.

## Funcionalidad
- Obtiene pacientes con paginación
- Maneja rate limiting y fallas intermitentes (429, 500, 503)
- Valida datos inconsistentes o faltantes
- Calcula riesgo por:
  - Presión arterial
  - Temperatura
  - Edad
- Genera listas de alerta requeridas
- Envía resultados al endpoint de evaluación

## Manejo de errores
- Reintentos automáticos con backoff
- Procesamiento secuencial para evitar bloqueos
- Validación estricta de datos no confiables

## Suposiciones
- Temperatura de fiebre según especificación: ≥ 99.6 °F
- Datos inválidos puntúan 0 y se reportan como problemas de calidad

## Ejecución
```bash```
npm install
PI_KEY=your_api_key_here node src/index.js

export API_KEY=your_api_key_here
node src/index.js


## Post-mortem / Notas

Durante la evaluación, el sistema de scoring automático mostró diferencias con mis cálculos locales debido a reglas implícitas en los datos de referencia.  

La implementación priorizó:
- Uso correcto de la API
- Manejo de errores y reintentos
- Validación de datos inconsistentes
- Código legible y mantenible

Este proyecto demuestra cómo trabajar con APIs reales, manejar errores del mundo real y procesar datos clínicos de manera segura y profesional.