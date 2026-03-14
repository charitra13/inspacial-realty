export interface Sector {
  icon: string;
  title: string;
  subtitle: string;
  tag: string;
  href: string;
}

export const sectors: Sector[] = [
  {
    icon: 'house',
    title: 'Residential Properties in Ahmedabad',
    subtitle:
      'Apartments · Villas · Plots · Weekend Homes — across West Ahmedabad\'s finest localities',
    tag: '₹40 Lakhs – ₹15 Crore',
    href: '/residential-properties-ahmedabad',
  },
  {
    icon: 'buildings',
    title: 'Commercial Real Estate in Ahmedabad',
    subtitle:
      'Offices · Preleased Assets · Floor Plates · Build-to-Suit · Corporate Leasing',
    tag: '₹50 Lakhs – ₹100 Crore+',
    href: '/commercial-property-ahmedabad',
  },
  {
    icon: 'plant',
    title: 'Agricultural Land Near Ahmedabad',
    subtitle:
      'Farm Land · NA Plots · Weekend Homes · Solar Land · Dholera SIR',
    tag: 'Across Ahmedabad Radius',
    href: '/agricultural-land-ahmedabad',
  },
  {
    icon: 'factory',
    title: 'Industrial Properties Ahmedabad',
    subtitle:
      'Warehousing · Factory Sheds · GIDC Plots · Industrial Land',
    tag: 'Sanand · Bavla · Dholera',
    href: '/industrial-property-ahmedabad',
  },
];
