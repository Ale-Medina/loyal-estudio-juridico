import fotoLuis from '../assets/team/luis.jpg'
import fotoAntonela from '../assets/team/antonela.jpg'
import fotoLujan from '../assets/team/lujan.jpg'
import fotoNarela from '../assets/team/narela.jpg'
import fotoSebastian from '../assets/team/sebastian.jpg'
import fotoLuciano from '../assets/team/luciano.jpg'

// Equipo de LOYAL. Para reemplazar una foto: ver README ("Cómo reemplazar las fotos").
// Para cambiar un WhatsApp: editar el campo `whatsapp` (acepta "+549..." o el número local).
const TEAM = [
  {
    id: 'luis-mendieta',
    name: 'Dr. Luis Mendieta Argañaraz',
    role: 'Abogado',
    initials: 'LM',
    photo: fotoLuis,
    areas: ['Penal', 'Laboral', 'Accidentes de tránsito', 'Familia', 'Daños y perjuicios', 'Cobro de pesos'],
    whatsapp: '+5493855077262',
  },
  {
    id: 'antonella-achaval',
    name: 'Dra. Antonella Achaval',
    role: 'MP 5293',
    initials: 'AA',
    photo: fotoAntonela,
    areas: [
      'Cobro de pesos',
      'Derecho de Familia: alimentos, divorcio, filiación, adopción, régimen de comunicación',
    ],
    whatsapp: '+5493854766642',
  },
  {
    id: 'lujan-gonzalez',
    name: 'Dra. Luján González',
    role: 'MP 5360',
    initials: 'LG',
    photo: fotoLujan,
    areas: ['Civil', 'Familia', 'Derechos Reales', 'Sucesiones', 'Laboral', 'Daños y perjuicios'],
    whatsapp: '+5493854205059',
  },
  {
    id: 'narela-fares',
    name: 'Dra. Narela Fares',
    role: 'MP 4980',
    initials: 'NF',
    photo: fotoNarela,
    areas: [
      'Familia: divorcios, cuota alimentaria, adopción, mediaciones',
      'Penal: excarcelaciones, cese de prisión',
    ],
    whatsapp: '3855307368',
  },
  {
    id: 'sebastian-muratore',
    name: 'Dr. Sebastián Muratore',
    role: 'MP 4868',
    initials: 'SM',
    photo: fotoSebastian,
    areas: ['Civil', 'Comercial', 'Familia', 'Sucesiones', 'Accidentes', 'Laboral', 'Penal', 'Género'],
    whatsapp: '+5493855873808',
  },
  {
    id: 'luciano-achaval',
    name: 'Dr. Luciano Achaval',
    role: 'MP a confirmar', // TODO: completar cuando el estudio confirme la matrícula
    initials: 'LA',
    photo: fotoLuciano,
    areas: ['Civil', 'Penal', 'Laboral', 'Familia'],
    whatsapp: '+5493855146012',
  },
]

export default TEAM
