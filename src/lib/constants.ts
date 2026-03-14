export const SITE = {
  name: 'Inspacial Realty',
  tagline: "Ahmedabad's Space Experts.",
  url: 'https://www.inspacialrealty.com',
  phone: '+91 XXXXX XXXXX',
  phoneClean: '+91XXXXXXXXXX',
  email: 'info@inspacialrealty.com',
  founderEmail: 'naman@inspacialrealty.com',
  address: '[Office Address], Ahmedabad, Gujarat',
  hours: 'Monday to Saturday, 10:00 AM – 7:00 PM',
  whatsappLink:
    'https://wa.me/91XXXXXXXXXX?text=Hi%2C+I+found+Inspacial+Realty+online.+I%27d+like+to+discuss+a+property+requirement.',
  instagram: 'https://www.instagram.com/inspacialrealty',
  facebook: 'https://www.facebook.com/inspacialrealty',
  linkedin: 'https://www.linkedin.com/company/inspacialrealty',
  rera: '[Your RERA Number]',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Residential', href: '/residential-properties-ahmedabad' },
  { label: 'Commercial', href: '/commercial-property-ahmedabad' },
  { label: 'Land & Industrial', href: '/agricultural-land-ahmedabad' },
  { label: 'Contact', href: '/contact-us' },
] as const;

export const SPECIALIST_CONTACTS = [
  {
    name: 'Mr. Suresh Motwani',
    role: 'Luxury Residential & Commercial',
    phone: '+91 XXXXX XXXXX',
  },
  {
    name: 'Sahil Makhwana',
    role: 'Rentals & Affordable',
    phone: '+91 XXXXX XXXXX',
  },
] as const;

export const COVERAGE_AREAS = [
  'Ambli',
  'Thaltej',
  'South Bopal',
  'Shela',
  'SG Highway',
  'Bodakdev',
  'Satellite',
  'SP Ring Road',
  'Sindhubhavan Road',
  'Sanand',
  'Dholera',
] as const;
