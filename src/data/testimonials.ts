export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  type: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'We came to Ahmedabad from Delhi with barely a day to spare, needing a luxury apartment on rent immediately. Naman made it happen before the end of the day. From shortlisting to signing — done. I have never experienced that kind of responsiveness from a real estate consultant.',
    name: 'Rahul K.',
    location: 'Delhi',
    type: 'Luxury Rental, West Ahmedabad',
  },
  {
    quote:
      'We have worked with Inspacial Realty more than once, and every time the experience has been the same: honest, clear, and completely stress-free. They never pushed us. They presented the right options and let us decide. That kind of integrity is rare in this industry.',
    name: 'Priya & Amit S.',
    location: '',
    type: 'Residential Purchase, Iscon Platinum',
  },
  {
    quote:
      "What impressed me most was that they advised me to wait on one property because the pricing wasn't right yet. Most agents would just push the sale. Inspacial told me the truth. When they came back with the right deal — it was exactly that.",
    name: 'Deepak M.',
    location: '',
    type: 'Plot Investment, South Bopal',
  },
];
