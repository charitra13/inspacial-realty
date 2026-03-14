import { SITE } from './constants';

export function getRealEstateAgentSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/logo.svg`,
    description:
      'Trusted real estate consultants in West Ahmedabad. Residential, commercial, agricultural and industrial property advisory. 34 years of family expertise.',
    telephone: SITE.phoneClean,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '[Your Street Address]',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '[Pin Code]',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      'West Ahmedabad',
      'Shela',
      'South Bopal',
      'Ambli',
      'Thaltej',
      'Bodakdev',
      'SG Highway',
      'Sanand',
      'Dholera',
    ],
    sameAs: [SITE.instagram, SITE.facebook, SITE.linkedin],
  };
}
