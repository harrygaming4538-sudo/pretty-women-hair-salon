import { ServiceItem, Stylist, Review } from '../types';

export const SALON_INFO = {
  name: 'Pretty Woman Hair & Beauty Salon',
  rating: 4.2,
  reviewCount: 177,
  category: 'Women Hair & Beauty Salon',
  address: '39 Slade Ln, Levenshulme, Manchester M13 0QJ, United Kingdom',
  postcode: 'M13 0QJ',
  city: 'Manchester',
  phone: '+44 7979 260597',
  formattedPhone: '+44 7979 260597',
  whatsappPhone: '447979260597',
  hoursStatus: 'Closed · Opens 11 AM',
  hours: [
    { day: 'Monday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Tuesday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Wednesday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Thursday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Friday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Saturday', open: '11:00 AM', close: '7:00 PM' },
    { day: 'Sunday', open: '11:00 AM', close: '5:00 PM' },
  ],
  googleMapsUrl: 'https://maps.google.com/?q=39+Slade+Ln,+Levenshulme,+Manchester+M13+0QJ',
  embedMapQuery: '39 Slade Ln, Levenshulme, Manchester M13 0QJ, UK',
  features: [
    'Women-Only Private Salon',
    'Experienced Stylists & Threading Experts',
    'Bridal & Special Event Packages',
    'Walk-Ins & Online Bookings',
    'Levenshulme Station Nearby'
  ]
};

export const SALON_SERVICES: ServiceItem[] = [
  // Hair Cutting & Styling
  {
    id: 'precision-cut',
    name: 'Precision Cutting & Finish',
    category: 'haircut',
    price: 35,
    durationMinutes: 45,
    description: 'Custom tailored precision haircut including wash, deep conditioning, and signature blow dry style.',
    popular: true,
    tags: ['Precision Cutting', 'Cut And Finish', 'Woman Hair', 'Hair Cutting']
  },
  {
    id: 'new-haircut-restyle',
    name: 'New Haircut & Style Transformation',
    category: 'haircut',
    price: 45,
    durationMinutes: 60,
    description: 'Complete hair restyle transformation consultation, cut, layer shaping, and professional finish.',
    popular: true,
    tags: ['New Haircut', 'Hair Transformation', 'Tailored Hair']
  },
  {
    id: 'blow-dry-styling',
    name: 'Blow Dry & Styling',
    category: 'styling',
    price: 25,
    durationMinutes: 30,
    description: 'Sleek straight, bouncy curls, or glamorous volume blow dry styling finish.',
    popular: true,
    tags: ['Blow Dry And Styling', 'Hair Styling', 'Hairstyling']
  },
  {
    id: 'personalised-hair-design',
    name: 'Personalised Hair & Tailored Cut',
    category: 'haircut',
    price: 40,
    durationMinutes: 50,
    description: 'Custom cut designed around your face shape, hair density, and daily routine.',
    tags: ['Personalised Hair', 'Tailored Hair']
  },

  // Hair Colouring
  {
    id: 'contemporary-colour',
    name: 'Contemporary Colour & Full Head Gloss',
    category: 'colouring',
    price: 65,
    durationMinutes: 90,
    description: 'Vibrant custom all-over hair color with rich dimensional tones and glossy shine finish.',
    popular: true,
    tags: ['Contemporary Colour', 'Hair Colouring', 'Hair Colouring']
  },
  {
    id: 'balayage-highlights',
    name: 'Balayage & Dimensional Highlights',
    category: 'colouring',
    price: 95,
    durationMinutes: 120,
    description: 'Hand-painted seamless balayage or foil highlights for natural-looking luminous depth.',
    popular: true,
    tags: ['Contemporary Colour', 'Hair Colouring', 'Hair Transformation']
  },
  {
    id: 'root-touchup',
    name: 'Root Touch-Up & Tone',
    category: 'colouring',
    price: 45,
    durationMinutes: 60,
    description: 'Seamless grey coverage or root regrowth refresh with luxury nourishing hair colour.',
    tags: ['Hair Colouring', 'Contemporary Colour']
  },

  // Hair Treatments
  {
    id: 'keratin-treatment',
    name: 'Keratin Smoothing Hair Treatment',
    category: 'treatments',
    price: 110,
    durationMinutes: 120,
    description: 'Intensive smoothing keratin treatment that eliminates frizz, adds glass shine, and lasts up to 3 months.',
    popular: true,
    tags: ['Hair Treatments', 'Hair Transformation']
  },
  {
    id: 'deep-moisture-treatment',
    name: 'Deep Conditioning Moisture Mask',
    category: 'treatments',
    price: 20,
    durationMinutes: 25,
    description: 'Restorative mask treatment for dry or color-treated hair, restoring elasticity and softness.',
    tags: ['Hair Treatments', 'Hairdressing']
  },

  // Bridal & Makeup
  {
    id: 'bridal-package',
    name: 'Complete Luxury Bridal Package',
    category: 'bridal',
    price: 220,
    durationMinutes: 180,
    description: 'Full bridal makeover including trial consultation, luxury bridal makeup, intricate hairstyle, and veil setting.',
    popular: true,
    tags: ['Bridal Package', 'Bridal Specialist', 'Wedding Stylist', 'Bridal Makeup']
  },
  {
    id: 'bridal-makeup-specialist',
    name: 'Bridal Glam Makeup',
    category: 'bridal',
    price: 110,
    durationMinutes: 90,
    description: 'HD camera-ready long-wearing bridal makeup crafted by our master bridal specialist.',
    popular: true,
    tags: ['Bridal Makeup', 'Bridal Specialist', 'Make-up services']
  },
  {
    id: 'party-makeup',
    name: 'Party & Glam Makeup Services',
    category: 'bridal',
    price: 55,
    durationMinutes: 60,
    description: 'Stunning evening glam or soft glam party makeup with lash application included.',
    popular: true,
    tags: ['Party Makeup', 'Make-up services']
  },

  // Facials & Beauty Treatments
  {
    id: 'facial-treatments',
    name: 'Deep Cleansing Facial Treatment',
    category: 'facials',
    price: 45,
    durationMinutes: 50,
    description: 'Rejuvenating skin facial with exfoliation, steam, pore extraction, and hydrating mask.',
    popular: true,
    tags: ['Facial Treatments', 'Beauty Treatments']
  },
  {
    id: 'glow-radiance-facial',
    name: 'Radiance & Hydration Glow Facial',
    category: 'facials',
    price: 55,
    durationMinutes: 60,
    description: 'Anti-aging and skin brightening treatment infused with hyaluronic acid and botanical serums.',
    tags: ['Facial Treatments', 'Beauty Treatments']
  },

  // Waxing & Hair Removal
  {
    id: 'full-face-threading-wax',
    name: 'Full Face Threading & Hot Wax',
    category: 'waxing',
    price: 18,
    durationMinutes: 25,
    description: 'Precise eyebrow shaping, upper lip, chin, and sideburn hair removal using gentle hot wax & threading.',
    popular: true,
    tags: ['Hair Removal', 'Hot Wax', 'Strip Wax']
  },
  {
    id: 'full-body-wax-package',
    name: 'Full Body Strip & Hot Wax Package',
    category: 'waxing',
    price: 75,
    durationMinutes: 75,
    description: 'Comprehensive smooth hair removal including full legs, arms, underarms, and bikini area.',
    tags: ['Hair Removal', 'Strip Wax', 'Hot Wax']
  },

  // Nails
  {
    id: 'manicure-pedicure-combo',
    name: 'Luxury Manicure & Pedicure Combo',
    category: 'nails',
    price: 48,
    durationMinutes: 70,
    description: 'Nail shaping, cuticle care, exfoliation scrub, massage, and long-lasting glossy gel polish.',
    popular: true,
    tags: ['Manicure', 'Manicures And Pedicures', 'Nails']
  },
  {
    id: 'gel-manicure',
    name: 'Gel Nails Manicure',
    category: 'nails',
    price: 28,
    durationMinutes: 40,
    description: 'Nail prep, shaping, and durable chip-resistant gel polish cured under UV light.',
    tags: ['Manicure', 'Nails']
  },

  // Laser Treatments
  {
    id: 'laser-hair-removal-session',
    name: 'Advanced Laser Hair Removal Session',
    category: 'laser',
    price: 60,
    durationMinutes: 45,
    description: 'Painless cooling laser hair reduction treatment for lasting silky smooth skin. Patch test included.',
    popular: true,
    tags: ['Laser Treatments', 'Hair Removal']
  }
];

export const SALON_STYLISTS: Stylist[] = [
  {
    id: 'salma',
    name: 'Salma (Manager & Master Stylist)',
    role: 'Salon Director & Senior Hair Transformation Specialist',
    specialties: ['Precision Cutting', 'Contemporary Colour', 'Bridal Specialist', 'Hair Transformation'],
    bio: 'Over 14 years of expertise in women hairdressing, tailored color, and bridal styling in Manchester.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  },
  {
    id: 'amira',
    name: 'Amira',
    role: 'Senior Hairdresser & Colourist',
    specialties: ['Balayage', 'Blow Dry & Styling', 'Contemporary Colour', 'Hair Treatments'],
    bio: 'Specialist in dimensional sun-kissed highlights, keratin smoothing, and voluminous blowouts.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    availableDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  },
  {
    id: 'zara',
    name: 'Zara',
    role: 'Bridal Stylist & Makeup Artist',
    specialties: ['Bridal Package', 'Party Makeup', 'Wedding Stylist', 'Make-up services'],
    bio: 'Creating breathtaking bridal looks and glamorous makeup tailored for weddings and festive occasions.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    availableDays: ['Thursday', 'Friday', 'Saturday', 'Sunday']
  },
  {
    id: 'fatima',
    name: 'Fatima',
    role: 'Beauty, Waxing & Threading Expert',
    specialties: ['Hot Wax', 'Strip Wax', 'Facial Treatments', 'Manicures And Pedicures'],
    bio: 'Dedicated beauty expert focused on gentle waxing, glass-skin facial treatments, and flawless nail care.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday']
  }
];

export const SALON_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Aisha K.',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Ma shaa Allah very lovely lady and staff! I got my haircut and blow dry styling done here. They listened so carefully to what length I wanted and gave my hair so much bounce and volume. Will definitely be coming back!',
    serviceCategory: 'Hair Cutting & Styling',
    verifiedCustomer: true,
    ownerResponse: 'Thank you so much Aisha! It was an absolute pleasure having you. We look forward to seeing you again soon!'
  },
  {
    id: 'r2',
    author: 'Hannah M.',
    rating: 5,
    date: '1 month ago',
    comment: 'The place looks amazing and the service is so professional! The atmosphere is clean, comfortable, and welcoming for ladies. Salma did my balayage and cut, and I got so many compliments!',
    serviceCategory: 'Hair Colouring',
    verifiedCustomer: true
  },
  {
    id: 'r3',
    author: 'Nadia R.',
    rating: 5,
    date: '1 month ago',
    comment: 'Booked the Bridal Package for my sister\'s wedding. The makeup stayed flawless all day and night and the hairstyle was gorgeous. The team worked so fast yet attentively!',
    serviceCategory: 'Bridal Package',
    verifiedCustomer: true,
    ownerResponse: 'Thank you Nadia! Congratulations to your sister. We were thrilled to be part of your special day.'
  },
  {
    id: 'r4',
    author: 'Sonia B.',
    rating: 4,
    date: '2 months ago',
    comment: 'Great threading and facial service. Very friendly staff and good pricing for Levenshulme. Was busy on Saturday so I recommend booking online beforehand!',
    serviceCategory: 'Beauty & Waxing',
    verifiedCustomer: true
  },
  {
    id: 'r5',
    author: 'Zainab T.',
    rating: 5,
    date: '3 months ago',
    comment: 'I got the keratin treatment and precision cut here. My frizzy hair is now super smooth and shiny! Great attention to detail and lovely cup of tea while waiting.',
    serviceCategory: 'Hair Treatments',
    verifiedCustomer: true
  },
  {
    id: 'r6',
    author: 'Priya P.',
    rating: 4,
    date: '3 months ago',
    comment: 'Got my gel manicure and pedicure done here. Clean instruments, lovely nail shape, and broad selection of gel colors. Very polite team.',
    serviceCategory: 'Nails & Pedicure',
    verifiedCustomer: true
  }
];

export const SALON_TRANSFORMATIONS = [
  {
    id: 't1',
    title: 'Contemporary Balayage & Gloss Finish',
    category: 'Colour & Styling',
    description: 'Rich dark brunette transformed with warm caramel balayage tones and glass gloss finish.',
    beforeImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    afterImage: '/src/assets/images/balayage_hair_colour_1785843573982.jpg',
    stylist: 'Salma & Amira'
  },
  {
    id: 't2',
    title: 'Bridal Hair & Makeup Makeover',
    category: 'Bridal Package',
    description: 'Intricate wedding hair updo styled with royal crystal veil and long-wearing glow glam makeup.',
    beforeImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    afterImage: '/src/assets/images/bridal_glam_styling_1785843557410.jpg',
    stylist: 'Zara'
  },
  {
    id: 't3',
    title: 'Precision Layer Cut & Voluminous Blowout',
    category: 'Haircut & Styling',
    description: 'Long heavy hair shaped with soft curtain bangs, face-framing layers, and bounce styling.',
    beforeImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=600&q=80',
    stylist: 'Salma'
  }
];
