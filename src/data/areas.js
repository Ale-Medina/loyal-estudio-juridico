const AREAS = [
  { id: 'penal', name: 'Derecho Penal' },
  { id: 'laboral', name: 'Derecho Laboral' },
  { id: 'civil', name: 'Derecho Civil' },
  { id: 'familia-sucesiones', name: 'Familia y Sucesiones' },
  { id: 'derechos-reales', name: 'Derechos Reales' },
  { id: 'accidentes-transito', name: 'Accidentes de tránsito' },
  { id: 'danos-perjuicios', name: 'Daños y perjuicios' },
  { id: 'cobro-pesos', name: 'Cobro de pesos' },
  { id: 'estafas-fraudes', name: 'Estafas y fraudes' },
].map((area, i) => ({ ...area, number: i + 1 }))

export default AREAS
