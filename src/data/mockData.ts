import { Program, Trainer, MembershipPlan, Transformation, Testimonial } from '../types';

export const programs: Program[] = [
  {
    id: '1',
    name: 'Strength Training',
    description: 'Build muscle mass and increase overall strength with compound movements and progressive overload.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    trainer: 'Mike Johnson',
    duration: '12 weeks',
    difficulty: 'Intermediate'
  },
  {
    id: '2',
    name: 'Weight Loss',
    description: 'Burn fat and transform your body with high-intensity workouts and cardio routines.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
    trainer: 'Sarah Williams',
    duration: '8 weeks',
    difficulty: 'Beginner'
  },
  {
    id: '3',
    name: 'CrossFit',
    description: 'High-intensity functional training combining weightlifting, cardio, and gymnastics.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
    trainer: 'Alex Thompson',
    duration: '10 weeks',
    difficulty: 'Advanced'
  },
  {
    id: '4',
    name: 'Bodybuilding',
    description: 'Sculpt your physique with targeted muscle building and aesthetic training programs.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
    trainer: 'Marcus Stone',
    duration: '16 weeks',
    difficulty: 'Advanced'
  },
  {
    id: '5',
    name: 'Yoga & Flexibility',
    description: 'Improve flexibility, balance, and mental clarity with guided yoga sessions.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    trainer: 'Emma Davis',
    duration: '6 weeks',
    difficulty: 'Beginner'
  },
  {
    id: '6',
    name: 'Personal Training',
    description: 'One-on-one customized training programs tailored to your specific goals.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop',
    trainer: 'Custom Trainer',
    duration: 'Flexible',
    difficulty: 'All Levels'
  }
];

export const trainers: Trainer[] = [
  {
    id: '1',
    name: 'Mike Johnson',
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop',
    specialty: 'Strength & Conditioning',
    experience: '10 years',
    instagram: '@mikethebeast',
    bio: 'Former powerlifting champion specializing in strength training and muscle building.'
  },
  {
    id: '2',
    name: 'Sarah Williams',
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
    specialty: 'Weight Loss & Nutrition',
    experience: '8 years',
    instagram: '@sarahfitpro',
    bio: 'Certified nutritionist and fitness coach helping clients achieve sustainable weight loss.'
  },
  {
    id: '3',
    name: 'Alex Thompson',
    photo: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=400&h=400&fit=crop',
    specialty: 'CrossFit & HIIT',
    experience: '7 years',
    instagram: '@alexcrossfit',
    bio: 'Level 3 CrossFit trainer pushing limits through high-intensity functional training.'
  },
  {
    id: '4',
    name: 'Marcus Stone',
    photo: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop',
    specialty: 'Bodybuilding',
    experience: '12 years',
    instagram: '@marcusmuscle',
    bio: 'Professional bodybuilder and coach with multiple competition wins.'
  },
  {
    id: '5',
    name: 'Emma Davis',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    specialty: 'Yoga & Mobility',
    experience: '6 years',
    instagram: '@emmayogaflow',
    bio: 'Certified yoga instructor focusing on flexibility, balance, and mindfulness.'
  },
  {
    id: '6',
    name: 'Chris Martinez',
    photo: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop',
    specialty: 'Athletic Performance',
    experience: '9 years',
    instagram: '@chrisathlete',
    bio: 'Sports performance coach working with professional athletes.'
  }
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: '1',
    name: 'Basic',
    price: 999,
    duration: 'month',
    features: [
      'Access to gym equipment',
      'Locker room access',
      'Free WiFi',
      'Open 6 AM - 10 PM',
      'Standard support'
    ]
  },
  {
    id: '2',
    name: 'Pro',
    price: 1999,
    duration: 'month',
    popular: true,
    features: [
      'All Basic features',
      'Group fitness classes',
      'Sauna & steam room',
      'Nutrition consultation',
      'Open 24/7',
      'Priority support',
      'Guest pass (2/month)'
    ]
  },
  {
    id: '3',
    name: 'Elite',
    price: 3999,
    duration: 'month',
    features: [
      'All Pro features',
      'Personal trainer (8 sessions/month)',
      'Customized diet plan',
      'Body composition analysis',
      'Supplement guidance',
      'Premium locker',
      'Unlimited guest passes',
      'Dedicated support'
    ]
  }
];

export const transformations: Transformation[] = [
  {
    id: '1',
    name: 'John Doe',
    before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop',
    after: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop',
    duration: '6 months',
    program: 'Weight Loss'
  },
  {
    id: '2',
    name: 'Jane Smith',
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop',
    after: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=500&fit=crop',
    duration: '4 months',
    program: 'Strength Training'
  },
  {
    id: '3',
    name: 'Robert Brown',
    before: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=500&fit=crop',
    after: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=400&h=500&fit=crop',
    duration: '8 months',
    program: 'Bodybuilding'
  },
  {
    id: '4',
    name: 'Lisa Anderson',
    before: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    after: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&h=500&fit=crop',
    duration: '5 months',
    program: 'CrossFit'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'David Wilson',
    photo: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Iron Temple Gym changed my life! Lost 30kg in 6 months with their amazing trainers and programs.',
    program: 'Weight Loss'
  },
  {
    id: '2',
    name: 'Rachel Green',
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Best gym in the city! The equipment is top-notch and the community is incredibly supportive.',
    program: 'Strength Training'
  },
  {
    id: '3',
    name: 'Tom Hardy',
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=100&h=100&fit=crop',
    rating: 5,
    text: 'The personal training sessions are worth every penny. My trainer Mike pushed me beyond my limits!',
    program: 'Personal Training'
  },
  {
    id: '4',
    name: 'Jessica Lee',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Amazing yoga classes and such a peaceful environment. Emma is an incredible instructor!',
    program: 'Yoga & Flexibility'
  }
];
