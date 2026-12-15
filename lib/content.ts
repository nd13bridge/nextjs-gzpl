// Contenido de presentación pendiente de validación por el despacho.
export const firm = {
  name: 'Fernando Portillo Abogados',
  fullName: 'Fernando Portillo Abogados',
  primaryName: 'Fernando',
  secondaryName: 'Portillo',
  phone: '666 271 818',
  email: 'info@levanteabogados.com',
  // Dirección pública de la web. Cambiarla aquí cuando se conecte el dominio definitivo.
  url: 'https://nextjs-gzpl.vercel.app',
  address: {
    streetAddress: 'C/ La Nucia, 4, entresuelo 2-2',
    postalCode: '03502',
    locality: 'Benidorm',
    region: 'Alicante',
  },
  // Horario propuesto; confirmar con el despacho.
  openingHours: [['09:00', '14:00'], ['16:00', '19:00']],
  preview: true,
  seoTitle: 'Abogado registral e inmobiliario | Fernando Portillo Abogados',
  description: 'Despacho especializado en derecho registral e inmobiliario: Registro de la Propiedad, Catastro, georreferenciación, compraventas y juicios sobre fincas. Asuntos en toda España.',
  presentation: [
    'Fernando Portillo Abogados es un despacho especializado en derecho registral e inmobiliario, con sede en Benidorm (Alicante). Asesoramos a particulares, promotores, constructoras, comunidades de propietarios e inversores, también extranjeros, en todo lo que afecta a una finca, esté donde esté: su compra y su venta, su descripción en el Registro de la Propiedad y en el Catastro, su superficie y sus linderos, las obras y divisiones que se hacen sobre ella y los pleitos que surgen cuando alguien discute su dominio o sus límites.',
    'Trabajamos a diario con Registros de la Propiedad, con el Catastro, con notarías y con técnicos topógrafos, y litigamos ante juzgados y audiencias provinciales de toda España. Esa práctica diaria nos permite anticipar cómo va a calificar un documento el registrador, qué pide el Catastro para corregir una parcela y qué camino es más rápido y seguro en cada caso: el notarial, el registral, el catastral o el judicial.',
    'Buena parte de este trabajo es documental y se tramita de forma telemática. Presentamos escritos en Registros y en el Catastro de cualquier provincia, recurrimos ante la Dirección General de Seguridad Jurídica y Fe Pública y nos coordinamos a distancia con la notaría y el técnico de la zona, de modo que podemos llevar su asunto aunque la finca o usted estén lejos de nuestro despacho.',
    'Nuestra forma de trabajar parte del estudio previo. Antes de firmar, de presentar o de demandar, revisamos las notas simples, las certificaciones catastrales, los títulos antiguos y la cartografía, y le explicamos con claridad las opciones, sus plazos, sus costes y sus riesgos.',
  ],
  reflection: ['Territorio y patrimonio.', 'Excelencia con nombre propio.'],
};

export const professionals = [
  {
    id: 'fernando',
    name: 'Fernando Portillo Laguna',
    jobTitle: 'Abogado',
    barNumber: '8044',
  },
  {
    id: 'emma',
    name: 'Emma Tania de la Gala Gallego',
    jobTitle: 'Abogada',
    barNumber: '8017',
  },
] as const;
