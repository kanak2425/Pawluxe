import { ServiceItem, Groomer, BeforeAfterItem, Review, BlogPost, MembershipPlan } from '../types';
import heroDogImg from '../assets/images/golden_retriever_hero_1784710806395.jpg';
import heroCatImg from '../assets/images/groomed_cat_hero_1784711410276.jpg';
import ragdollCatImg from '../assets/images/groomed_ragdoll_cat_1784711424073.jpg';
import groomerElenaImg from '../assets/images/groomer_elena_1784710821089.jpg';
import beforeAfterImg from '../assets/images/before_after_pet_1784710838032.jpg';

export { heroDogImg, heroCatImg, ragdollCatImg, groomerElenaImg, beforeAfterImg };

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'full-grooming',
    title: 'Full Grooming',
    description: 'Comprehensive head-to-paw styling session including relaxing bath, fluff dry, haircut, ear sanitizing & nail grind.',
    price: 85,
    durationMinutes: 90,
    iconName: 'Scissors',
    category: 'grooming',
    popular: true,
    features: ['Custom Breed Styling', 'Hydrating Shampoo Bath', 'Hand Fluff Blow-Dry', 'Nail Grinding & Trimming', 'Ear Canal Cleaning', 'Scented Silk Polish']
  },
  {
    id: 'luxury-bath',
    title: 'Luxury Bath',
    description: 'Deep cleansing organic shampoo massage with coat conditioning, high-velocity blow dry, and silky brushing.',
    price: 55,
    durationMinutes: 60,
    iconName: 'ShowerHead',
    category: 'bath',
    popular: false,
    features: ['Organic Oat & Chamomile Wash', 'Deep Conditioning Mask', 'Warm Air Hand Dry', 'Gentle Brush Out', 'Fresh Cologne Finish']
  },
  {
    id: 'nail-trimming',
    title: 'Nail Trimming & Paw Spa',
    description: 'Precision claw clipping, electric smooth grinding, and organic shea butter paw pad massage.',
    price: 25,
    durationMinutes: 20,
    iconName: 'Sparkles',
    category: 'care',
    features: ['Quick & Low-Stress Clip', 'Smooth Diamond Grinding', 'Organic Paw Pad Balm', 'Paw Hair Tidy']
  },
  {
    id: 'puppy-grooming',
    title: 'Puppy Grooming Intro',
    description: 'Gentle, positive-reinforcement acclimatization session designed for puppies under 6 months.',
    price: 45,
    durationMinutes: 45,
    iconName: 'Heart',
    category: 'grooming',
    features: ['Playful Stress-Free Bath', 'Warm Towel Dry & Fluff', 'Light Sanitary & Eye Trim', 'Treat Rewards & Cuddles', 'First Grooming Certificate']
  },
  {
    id: 'cat-grooming',
    title: 'Cat Grooming Suite',
    description: 'Fear-free feline styling in a serene, isolated feline suite with noise dampening and soft pheromone diffusers.',
    price: 95,
    durationMinutes: 75,
    iconName: 'Cat',
    category: 'grooming',
    popular: true,
    features: ['Quiet Dry/Moist Bath', 'De-matting & Comb Out', 'Claw Cap Application / Trim', 'Ear & Eye Wipe', 'Feline Pheromone Relaxation']
  },
  {
    id: 'luxury-spa',
    title: 'Luxury Spa & Blueberry Facial',
    description: 'Ultimate pampering with antioxidant blueberry facial, warm aromatherapy bath, and dead sea mud coat mask.',
    price: 120,
    durationMinutes: 105,
    iconName: 'Sparkle',
    category: 'spa',
    popular: true,
    features: ['Tear-Stain Clearing Facial', 'Aromatherapy Mud Mask', 'Paw Pad Soak & Hydration', 'Silk Fur Conditioning', 'Gourmet Treat Platter']
  },
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning & Breath Care',
    description: 'Gentle ultrasonic plaque removal, enzymatic brushing, and refreshing mint gel application.',
    price: 35,
    durationMinutes: 25,
    iconName: 'Smile',
    category: 'care',
    features: ['Enzymatic Plaque Polish', 'Ultrasonic Calculus Scaling', 'Breath Freshening Gel', 'Gum Health Inspection']
  },
  {
    id: 'ear-cleaning',
    title: 'Ear Cleaning & Flushing',
    description: 'Soothing ear canal flush with natural tea tree oil formula, excess hair plucking, and infection inspection.',
    price: 20,
    durationMinutes: 15,
    iconName: 'ShieldCheck',
    category: 'care',
    features: ['Natural Antiseptic Flush', 'Excess Ear Hair Tidy', 'Moisture Wicking Polish', 'Otoscope Health Scan']
  },
  {
    id: 'de-shedding',
    title: 'De-Shedding Ultra Treatment',
    description: 'Specialized FURminator undercoat rake treatment paired with anti-shedding shampoo to reduce shedding up to 90%.',
    price: 75,
    durationMinutes: 70,
    iconName: 'Wind',
    category: 'grooming',
    features: ['Fur-Loosening Hydrobath', 'Undercoat Rake Extraction', 'High-Velocity Shed Blowout', 'Shed-Shield Silk Spray']
  }
];

export const GROOMERS_DATA: Groomer[] = [
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Master Stylist & Founder',
    experienceYears: 12,
    bio: 'AKC Master Certified Stylist specializing in show-standard hand-scissor work and Asian Fusion styling.',
    image: groomerElenaImg,
    specialties: ['Hand Scissoring', 'Asian Fusion Style', 'Poodles & Doodles'],
    certifications: ['Master Groomer Certification', 'Pet First Aid & CPR', 'Behavioral Fear-Free'],
    favoriteBreed: 'Standard Poodle',
    rating: 4.98,
    reviewsCount: 340
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Feline & Gentle Care Specialist',
    experienceYears: 9,
    bio: 'Patient feline whisperer certified in Low-Stress Handling, bringing peaceful energy to nervous pets.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    specialties: ['Cat Grooming', 'Anxious Dogs', 'De-Matting'],
    certifications: ['CFMG Feline Master Groomer', 'Fear Free Certified'],
    favoriteBreed: 'Persian & Ragdoll',
    rating: 4.95,
    reviewsCount: 215
  },
  {
    id: 'sophia-lin',
    name: 'Sophia Lin',
    role: 'Spa & Aesthetic Director',
    experienceYears: 7,
    bio: 'Passionate about coat skin health, aromatherapy balms, and organic coat restorative facial balms.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    specialties: ['Blueberry Facials', 'Coat Restorative Mud Baths', 'Creative Dye Art'],
    certifications: ['Dermatological Coat Specialist', 'Pet Hydrotherapy'],
    favoriteBreed: 'Golden Retriever',
    rating: 4.97,
    reviewsCount: 189
  },
  {
    id: 'david-miller',
    name: 'David Miller',
    role: 'Puppy & Large Breed Expert',
    experienceYears: 8,
    bio: 'Enthusiastic and energetic handler loved by Bernese Mountain Dogs, Great Danes, and playful puppies.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    specialties: ['Puppy First Groom', 'Big Breeds (>70lbs)', 'Undercoat Blowouts'],
    certifications: ['Gentle Canine Handling', 'K9 CPR Certified'],
    favoriteBreed: 'Bernese Mountain Dog',
    rating: 4.96,
    reviewsCount: 278
  }
];

export const BEFORE_AFTER_DATA: BeforeAfterItem[] = [
  {
    id: 'ba-1',
    petName: 'Max',
    breed: 'Golden Retriever',
    service: 'Full Luxury Grooming & Blueberry Spa',
    beforeImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
    afterImage: beforeAfterImg,
    notes: 'Max came in with tangled undercoat fur after muddy trail runs. After our deep de-shedding bath and silk spray, his coat looks luminous and fluffy!'
  },
  {
    id: 'ba-2',
    petName: 'Oliver',
    breed: 'Persian Cat',
    service: 'Gentle De-matting & Silk Bath',
    beforeImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    afterImage: heroCatImg,
    notes: 'Oliver was anxious about bath sounds. Our isolated feline suite and calm hydro-massage restored his coat to silky soft perfection.'
  },
  {
    id: 'ba-3',
    petName: 'Bella',
    breed: 'Toy Poodle',
    service: 'Asian Fusion Teddy Bear Trim',
    beforeImage: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1591769225440-811ad7d6eab2?auto=format&fit=crop&q=80&w=800',
    notes: 'Bella had overgrown face fuzz covering her eyes. Elena sculpted a cute plush teddy head with rounded pom-pom paws.'
  },
  {
    id: 'ba-4',
    petName: 'Cleo',
    breed: 'Ragdoll Cat',
    service: 'Feline Lion Cut & Claw Care',
    beforeImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800',
    afterImage: ragdollCatImg,
    notes: 'Cleo received our specialized Feline Suite treatment. Her fur was brushed out with organic leave-in conditioners and claw pads moisturized with shea butter.'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    ownerName: 'Sarah Jenkins',
    petName: 'Waffles',
    petBreed: 'Goldendoodle',
    petPhoto: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '2 days ago',
    comment: 'PawLuxe is hands down the best grooming salon in the city! Waffles usually trembles at groomers, but here he literally trotted in happily. Elena gave him the softest teddy bear cut!',
    serviceUsed: 'Full Grooming',
    verified: true
  },
  {
    id: 'rev-2',
    ownerName: 'Michael Chang',
    petName: 'Milo',
    petBreed: 'Corgi',
    petPhoto: 'https://images.unsplash.com/photo-1612536057832-2ff7ead7819c?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '1 week ago',
    comment: 'The de-shedding treatment is pure magic. Milo sheds enough for 3 dogs every spring, but after his visit we barely see a single loose hair on our sofa!',
    serviceUsed: 'De-Shedding Ultra',
    verified: true
  },
  {
    id: 'rev-3',
    ownerName: 'Emily Watson',
    petName: 'Cleo',
    petBreed: 'Ragdoll Cat',
    petPhoto: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Finding a groomer who truly understands cat psychology is rare. Marcus treated Cleo like royalty in their dedicated quiet feline room. 10/10 service!',
    serviceUsed: 'Cat Grooming Suite',
    verified: true
  },
  {
    id: 'rev-4',
    ownerName: 'David & Lisa K.',
    petName: 'Teddy',
    petBreed: 'Pomeranian',
    petPhoto: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '3 weeks ago',
    comment: 'The Blueberry facial left Teddy smelling like a gourmet bakery for weeks! The online booking experience was so smooth, and we loved the photo update sent right after!',
    serviceUsed: 'Luxury Spa',
    verified: true
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic-paw',
    name: 'Basic Paw',
    monthlyPrice: 49,
    annualPriceMonthly: 39,
    description: 'Essential monthly maintenance for coat freshness and nail health.',
    features: [
      '1 Organic Bath & Blow-Dry / month',
      'Unlimited Nail Trim & Grinding',
      '10% off all Add-on Spa Treatments',
      'Complimentary Teeth Brushing',
      'Flex Cancellation (up to 12h prior)'
    ]
  },
  {
    id: 'premium-paw',
    name: 'Premium Paw',
    popular: true,
    badge: 'MOST POPULAR',
    monthlyPrice: 89,
    annualPriceMonthly: 71,
    description: 'Complete monthly styling and bi-weekly bath for the pampered pet.',
    features: [
      '1 Full Grooming Session / month',
      '1 Refreshing Luxury Bath / month',
      'Unlimited Nail & Ear Care',
      'Free Blueberry Facial Add-on',
      '15% off Retail Products',
      'Priority Booking Slot Reservation'
    ]
  },
  {
    id: 'vip-paw-club',
    name: 'VIP Paw Club',
    monthlyPrice: 149,
    annualPriceMonthly: 119,
    description: 'Unlimited luxury care with private chauffeur pickup and VIP suite access.',
    features: [
      'Unlimited Luxury Baths',
      '1 Full Custom Styling Session / month',
      'Free Home Pickup & Dropoff (5 mi radius)',
      'Free De-Shedding & Teeth Scaling',
      'Private Quiet Suite Access',
      '20% off all Spa Services & Retail'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: '5 Secrets to Prevent Coat Matting Between Grooming Trips',
    excerpt: 'Simple daily 3-minute brushing routines that keep fluff tangle-free and silky soft.',
    category: 'Coat Maintenance',
    readTime: '4 min read',
    author: 'Elena Rostova',
    date: 'July 18, 2026',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600',
    content: `Coat matting isn't just an aesthetic issue—it can trap moisture against your pet's skin, leading to irritation and discomfort. Here are 5 quick tips from our master groomers:

1. **Invest in a Line-Brushing Technique**: Divide your dog's fur into sections and brush from skin to hair tips using a slicker brush, followed by a metal greyhound comb.
2. **Never Bath a Matted Dog**: Water makes tight mats swell and shrink tighter like felt! Always detangle fur completely before shampooing.
3. **Use Leave-In Hydrating Conditioning Sprays**: Lightweight silk oils lubricate fur strands so slicker brushes slide smoothly without pulling.
4. **Pay Special Attention to Friction Zones**: Armpits, behind ears, collar zones, and tail bases are matting hotspots that require daily 30-second passes.
5. **Schedule Regular 4-6 Week Professional Grooming**: Consistent schedules prevent deep undercoat compacting.`
  },
  {
    id: 'blog-2',
    title: 'Why Blueberry Facials Are the Ultimate Treat for Dog Tear Stains',
    excerpt: 'How antioxidant-rich natural berries gently cleanse facial folds and brighten fur around eyes.',
    category: 'Spa & Wellness',
    readTime: '3 min read',
    author: 'Sophia Lin',
    date: 'July 10, 2026',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=600',
    content: `Tear staining is common in light-coated breeds like Poodles, Malteses, and Bichons. Our signature Blueberry Facial uses natural fruit antioxidants, coconut cleanser, and aloe vera to gently lift reddish porphyrin stains without burning sensitive eyes.

The blend acts as a soothing facial massage that relaxes dogs deeply while clearing buildup around wrinkles and snout folds. Pets leave smelling delicious with bright, revitalized eyes!`
  },
  {
    id: 'blog-3',
    title: 'Understanding Feline Fear-Free Grooming: Creating a Calm Environment',
    excerpt: 'How quiet suites and synthetic pheromones make feline grooming a soothing experience.',
    category: 'Cat Care',
    readTime: '5 min read',
    author: 'Marcus Vance',
    date: 'June 28, 2026',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600',
    content: `Cats process environmental stress differently than dogs. Sudden high-velocity dryer noise or barking dogs can induce extreme feline anxiety. At PawLuxe, we created a dedicated Feline Suite equipped with:

- **Feliway Pheromone Diffusers**: Emitting synthetic feline facial pheromones that signal safety.
- **Sound Isolation Chambers**: Dampening ambient noise and high frequencies.
- **Low-Moisture Waterless Baths**: Organic dry foaming cleansers for cats who prefer avoiding running water.
- **Towel Wrapping Techniques**: Known as the 'kitty burrito' to comfort paws during claw trims.`
  }
];
