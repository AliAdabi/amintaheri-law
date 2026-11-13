export const SITE = {
  name: 'Law Office of Kamran Amintaheri',
  shortName: 'Amintaheri Law',
  tagline: 'Strategic Advocacy. Real Results.',
  phone: '(858) 585-0198',
  phoneHref: 'tel:+18585850198',
  email: 'kamyarun@gmail.com',
  address: ' 1670 Kettner Blvd 218, San Diego, CA 92101',
  city: 'San Diego, California',
  hours: 'Mon - Fri: 9:00 AM - 6:00 PM',
  hoursExtra: 'Weekends: By Appointment',
  // Formspree endpoint for the contact form, e.g. 'https://formspree.io/f/abcdwxyz'
  formspreeEndpoint: 'https://formspree.io/f/xjywgope',
};

export const NAV_LINKS = [
  { label: 'About',          href: '/#about' },
  { label: 'Practice Areas', href: '/#practice' },
  { label: 'Results',        href: '/#testimonials' },
  { label: 'FAQ',            href: '/#faq' },
  { label: 'Contact',        href: '/#contact' },
];

export const STATS = [
  { value: '500+', label: 'Clients Represented' },
  { value: '15+',  label: 'Years of Experience' },
  { value: '$M+',  label: 'Recovered for Clients' },
  { value: 'Free', label: 'Initial Consultation' },
];

export const PRACTICE_AREAS = [
  {
    id: 'personal-injury',
    title: 'Personal Injury',
    icon: 'injury',
    description:
      'When someone\'s negligence leaves you injured, you deserve full and fair compensation. We fight relentlessly on your behalf so you can focus on healing.',
    items: [
      'Car & Truck Accidents',
      'Slip and Fall Injuries',
      'Motorcycle Accidents',
      'Wrongful Death',
      'Workplace Injuries',
    ],
  },
  {
    id: 'business-law',
    title: 'Business Law',
    icon: 'business',
    description:
      'From formation to disputes, we provide comprehensive legal guidance to help your business grow, stay protected, and thrive in a complex regulatory landscape.',
    items: [
      'Business Formation & Structure',
      'Contract Drafting & Review',
      'Commercial Disputes',
      'Partnerships & Agreements',
      'Business Transactions',
    ],
  },
  {
    id: 'immigration',
    title: 'Immigration Law',
    icon: 'immigration',
    description:
      'Navigating U.S. immigration law can be overwhelming. We guide individuals and families through visas, green cards, citizenship, and complex immigration matters.',
    items: [
      'Family-Based Immigration',
      'Green Cards & Adjustment of Status',
      'Naturalization & Citizenship',
      'Work Visas & Employment Authorization',
      'Deportation Defense',
    ],
  },
];

export const VALUES = [
  {
    title: 'Personalized Legal Strategy',
    body: 'Every case is unique. We invest time to understand your situation and craft a strategy built specifically around your goals.',
  },
  {
    title: 'Clear Communication',
    body: 'You will always know where your case stands. We keep you informed at every step with honest, straightforward updates.',
  },
  {
    title: 'Relentless Representation',
    body: 'Whether at the negotiating table or in the courtroom, we advocate aggressively and professionally for the outcome you deserve.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Attorney Amintaheri exceeded every expectation. After my car accident, I had no idea where to turn. He handled everything with professionalism and genuine care. I couldn\'t recommend him more highly.',
    name: 'M. Ramirez',
    area: 'Personal Injury Client',
  },
  {
    quote:
      'Kamran helped my family navigate a complex green card process that other attorneys said was impossible. He was thorough, patient, and always available to answer our questions. We are forever grateful.',
    name: 'S. Moradi',
    area: 'Immigration Client',
  },
  {
    quote:
      'When I needed to structure my new business and draft partnership agreements, Kamran made the entire process clear and painless. He protected my interests at every step. Excellent legal representation.',
    name: 'D. Park',
    area: 'Business Law Client',
  },
];

export const FAQS = [
  {
    q: 'How much does it cost to hire your firm?',
    a: 'Our fee structure depends on the type of case. Personal Injury cases are handled on a contingency basis -- you pay nothing unless we win your case. Business Law and Immigration matters are typically handled on a flat fee or hourly basis. Your initial consultation is always free.',
  },
  {
    q: 'Do you offer free consultations?',
    a: 'Yes. We offer a free initial consultation for all practice areas. During this meeting, Attorney Amintaheri will review the facts of your case, answer your questions honestly, and advise you on the best path forward -- with no obligation to retain our services.',
  },
  {
    q: 'How long will my case take?',
    a: 'Case timelines vary significantly based on complexity and court schedules. Personal injury cases may resolve in months or take a year or more if they go to trial. Immigration cases depend on government processing times. We will give you realistic expectations and keep you informed throughout.',
  },
  {
    q: 'What should I bring to my first consultation?',
    a: 'Bring any documents relevant to your situation -- accident reports, medical records, contracts, immigration documents, or correspondence. Even if you don\'t have everything, we can still evaluate your case.',
  },
  {
    q: 'Do you handle cases outside of San Diego?',
    a: 'We are licensed to practice law in the State of California and handle cases throughout the state. For federal immigration matters, we represent clients regardless of their location.',
  },
  {
    q: 'Is submitting this form confidential?',
    a: 'Submitting an inquiry through our contact form does not create an attorney-client relationship and should not contain time-sensitive or confidential information. For urgent legal matters, please call our office directly.',
  },
];
