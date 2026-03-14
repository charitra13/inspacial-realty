export interface PageSEO {
  title: string;
  description: string;
  h1: string;
  canonical: string;
  ogImage?: string;
  noindex?: boolean;
}

const BASE_URL = 'https://www.inspacialrealty.com';

export const pageSEO: Record<string, PageSEO> = {
  home: {
    title: 'Inspacial Realty | Real Estate Consultants Ahmedabad',
    description:
      'Trusted property consultants in West Ahmedabad. Residential, commercial, agricultural & industrial. 34 years of family expertise. Call us today.',
    h1: 'Real Estate Consultants in Ahmedabad — Inspacial Realty',
    canonical: `${BASE_URL}/`,
  },
  about: {
    title: 'About Inspacial Realty | West Ahmedabad Property Experts',
    description:
      'Meet the team behind Ahmedabad\'s most trusted property firm — 34 years of family real estate expertise and a modern, transparent approach.',
    h1: 'About Inspacial Realty — West Ahmedabad\'s Property Consultants',
    canonical: `${BASE_URL}/about-us`,
  },
  residential: {
    title: 'Residential Properties West Ahmedabad | Inspacial Realty',
    description:
      'Apartments, villas, plots & weekend homes across Ambli, Shela, South Bopal & West Ahmedabad. Luxury to affordable. Developer-direct pricing.',
    h1: 'Residential Properties in West Ahmedabad',
    canonical: `${BASE_URL}/residential-properties-ahmedabad`,
  },
  commercial: {
    title: 'Commercial Property Ahmedabad | Preleased & Offices',
    description:
      'Office spaces, preleased assets, showrooms, build-to-suit & corporate leasing. Talk to Inspacial Realty today.',
    h1: 'Commercial Real Estate in Ahmedabad',
    canonical: `${BASE_URL}/commercial-property-ahmedabad`,
  },
  agricultural: {
    title: 'Agricultural & Industrial Land Ahmedabad | Inspacial',
    description:
      'Farm land, NA plots, Dholera SIR, industrial plots & warehousing across Ahmedabad. Expert advisory — Inspacial Realty.',
    h1: 'Agricultural Land Near Ahmedabad',
    canonical: `${BASE_URL}/agricultural-land-ahmedabad`,
  },
  industrial: {
    title: 'Industrial Property Ahmedabad | Plots & Warehousing',
    description:
      'Industrial plots, warehousing, factory sheds & GIDC plots near Ahmedabad. Sanand, Bavla, Dholera corridor. Expert advisory.',
    h1: 'Industrial Properties Near Ahmedabad',
    canonical: `${BASE_URL}/industrial-property-ahmedabad`,
  },
  contact: {
    title: 'Contact Inspacial Realty | Property Consultants Ahmedabad',
    description:
      'Reach Ahmedabad\'s trusted property consultants. We respond in 15 minutes. Call, WhatsApp, or submit an inquiry today.',
    h1: 'Contact Our Property Consultants in Ahmedabad',
    canonical: `${BASE_URL}/contact-us`,
  },
  thankYou: {
    title: 'Thank You | Inspacial Realty',
    description: 'Thank you for your inquiry. Our team will contact you within 15 minutes.',
    h1: 'Thank You. We Have Your Inquiry.',
    canonical: `${BASE_URL}/thank-you`,
    noindex: true,
  },
  privacy: {
    title: 'Privacy Policy | Inspacial Realty',
    description: 'Privacy policy for Inspacial Realty website.',
    h1: 'Privacy Policy',
    canonical: `${BASE_URL}/privacy-policy`,
  },
  terms: {
    title: 'Terms of Use | Inspacial Realty',
    description: 'Terms of use for Inspacial Realty website.',
    h1: 'Terms of Use',
    canonical: `${BASE_URL}/terms-of-use`,
  },
};
