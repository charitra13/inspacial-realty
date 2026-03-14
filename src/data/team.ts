export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  image?: string;
}

export const team: TeamMember[] = [
  {
    name: 'Naman Dad',
    title: 'Founder & Principal Consultant',
    bio: 'BSc Management & Marketing, Royal Holloway University of London (2021). Leads all client relationships, residential and commercial advisory, and developer partnerships across West Ahmedabad.',
  },
  {
    name: 'Mr. Suresh Chandra Dad',
    title: 'Co-Founder & Director',
    bio: '34 years in real estate. Expert in deal structuring, land valuation, investment advisory, and long-horizon property strategy.',
  },
  {
    name: 'Mr. Mukesh Dad',
    title: 'Co-Founder & Director',
    bio: '34 years in real estate development, land trading, and commercial advisory. Specializes in large-ticket acquisitions and complex multi-party transactions.',
  },
  {
    name: 'Mr. Suresh Motwani',
    title: 'Senior Consultant — Luxury',
    bio: "15 years in Ahmedabad's West Zone real estate market. Specializes entirely in luxury residential and premium commercial properties.",
  },
  {
    name: 'Sahil Makhwana',
    title: 'Consultant — Rentals & Commercial',
    bio: "4 years building deep knowledge of Ahmedabad's rental and commercial leasing market. Fast closures, strong tenant network.",
  },
];
