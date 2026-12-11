export const BUSINESS_INFO = {
  name: 'Magic Touch Beauty Parlour',
  shortName: 'Magic Touch',
  subtitle: 'BEAUTY & BRIDAL STUDIO',
  owner: 'Gayathri K',
  tagline: 'We enhance your beauty, our responsibility.',
  phoneDisplay: '90037 97488',
  phoneFull: '+91 90037 97488',
  phoneHref: 'tel:+919003797488',
  whatsappNumber: '919003797488',
  whatsappBaseUrl: 'https://wa.me/919003797488',
  instagramUrl: 'https://www.instagram.com/gayathri_makeupartist_dgl/',
  instagramHandle: '@gayathri_makeupartist_dgl',
  addressLines: [
    '3/649, Postal Colony, Abirami Nagar,',
    'Pillayar Kovil Street, NS Nagar,',
    'Dindigul – 624001, Tamil Nadu.',
  ],
  addressFull:
    '3/649, Postal Colony, Abirami Nagar, Pillayar Kovil Street, NS Nagar, Dindigul – 624001, Tamil Nadu.',
  city: 'Dindigul, Tamil Nadu',
  homeServiceNote: 'Home Service Available',
  hoursPlaceholder:
    'Studio hours placeholder — please confirm exact opening and closing hours directly with Gayathri K via WhatsApp or phone before visiting.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=3%2F649+Postal+Colony+Abirami+Nagar+NS+Nagar+Dindigul+624001+Tamil+Nadu',
};

export function createWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encoded}`;
}
