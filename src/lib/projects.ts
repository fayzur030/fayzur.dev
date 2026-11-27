import banglaSanbad from '@/assets/bangla_sonbad.png'
import bazarDor from '@/assets/bazar_dor.png'
import socialBridge from '@/assets/socialBridge.png'
import rentora from '@/assets/rentora.png'
import fit_log from '@/assets/fit_log.png'

import { StaticImageData } from 'next/image'

// =========================================================
// PROJECT TYPES
// =========================================================

export type ProjectDetails = {
  slug: string
  title: string
  tagline: string
  description: string

  overview: {
    problem: string
    features: string[]
  }

  techStack: {
    frontend?: string[]
    backend?: string[]
    database?: string[]
    authentication?: string[]
    payments?: string[]
    tools?: string[]
  }

  image: string | StaticImageData
  liveUrl: string
  githubClientUrl?: string
  githubServerUrl?: string

  challenges: string[]
  futureImprovements: string[]
}

export type Project = {
  slug: string
  title: string
  description: string
  tech: string[]
  image: string | StaticImageData
  initials?: string
}

// =========================================================
// PROJECTS
// =========================================================

export const projects: Project[] = [
  {
    slug: 'rentora',
    title: 'Rentora',
    description:
      'A full-stack equipment rental platform featuring role-based authentication, equipment management, online payments, and an admin approval workflow.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    image: rentora,
    initials: 'RE',
  },

  {
    slug: 'social-bridge',
    title: 'SocialBridge',
    description:
      'A social development events platform that connects people with community activities, allowing users to discover events, participate in initiatives, and organize meaningful activities.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Express.js',
      'MongoDB',
      'Better Auth',
    ],
    image: socialBridge,
    initials: 'SB',
  },

]

// =========================================================
// PROJECT DETAILS
// =========================================================

export const projectDetails: Record<string, ProjectDetails> = {
  // =========================================================
  // RENTORA
  // =========================================================

  rentora: {
    slug: 'rentora',
    title: 'Rentora',
    tagline: 'Rent Smart. Manage Better.',

    description:
      'A full-stack equipment rental platform designed to simplify the equipment rental process for customers and rental businesses. Rentora provides a centralized platform for discovering rental equipment, managing rental operations, processing payments, and handling equipment approval workflows through role-based dashboards.',

    overview: {
      problem:
        'Managing equipment rentals manually can create difficulties in tracking equipment availability, handling rental requests, managing payments, and maintaining proper business operations. Rentora provides a centralized digital solution that connects customers, rental providers, and administrators through an organized rental management system.',

      features: [
        'Role-based authentication and authorization for different user roles',

        'Dedicated dashboards for customers, rental providers, and administrators',

        'Browse and explore available rental equipment',

        'View detailed equipment information, pricing, and availability',

        'Submit equipment rental requests',

        'Manage rental requests and rental records',

        'Create and manage equipment listings',

        'Implement an admin approval workflow for equipment listings',

        'Secure online payment integration for rental transactions',

        'Manage rental orders and payment information',

        'Control equipment listing status through administrative approval',

        'Provide contextual success and error notifications',

        'Responsive interface optimized for desktop, tablet, and mobile devices',
      ],
    },

    techStack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],

      backend: ['Node.js', 'Express.js', 'REST API'],

      database: ['MongoDB'],

      authentication: ['Role-Based Authentication', 'Role-Based Authorization'],

      payments: ['Online Payment Integration'],

      tools: ['Lucide React', 'Sonner', 'Vercel', 'Render', 'Git', 'GitHub'],
    },

    image: rentora,

    liveUrl: 'https://rentora-client-amber.vercel.app/',
    githubClientUrl: 'https://github.com/fayzur030/rentora-client',
    githubServerUrl: 'https://github.com/fayzur030/rentora-server',

    challenges: [
      'Designing a role-based system for customers, rental providers, and administrators',

      'Implementing role-based access control for protected routes and dashboard features',

      'Developing a rental management workflow for equipment listings and rental requests',

      'Implementing an admin approval workflow to control equipment listing visibility',

      'Integrating online payment functionality into the rental process',

      'Managing equipment, rental, and payment data consistently across the application',

      'Building a responsive dashboard experience for different user roles',

      'Handling API requests and providing meaningful feedback for user actions',
    ],

    futureImprovements: [
      'Real-time equipment availability tracking',

      'Advanced equipment search and filtering',

      'Rental date selection and availability calendar',

      'Rental cancellation and refund management',

      'Equipment reviews and rating system',

      'Rental history and downloadable invoices',

      'Automated rental reminders and notifications',

      'Revenue analytics and business performance reports',

      'Advanced inventory and equipment maintenance tracking',

      'Real-time notifications for rental and approval status updates',
    ],
  },

  // =========================================================
  // SOCIALBRIDGE
  // =========================================================

  'social-bridge': {
    slug: 'social-bridge',
    title: 'SocialBridge',
    tagline: 'Small Actions. Big Change.',

    description:
      'A full-stack social development events platform designed to connect people with meaningful community activities. SocialBridge allows users to discover upcoming events, participate in social initiatives, organize community activities, and manage their event participation through a responsive and user-friendly platform.',

    overview: {
      problem:
        'Finding and participating in community development activities can be difficult when event information is scattered across different platforms. SocialBridge provides a centralized platform where users can discover social events, join meaningful initiatives, and organize activities that contribute to positive community development.',

      features: [
        'User authentication with email and Google sign-in',

        'Create and organize social development events',

        'Browse upcoming community events',

        'Explore events by category',

        'View detailed event information and event locations',

        'Join events and manage participation',

        'View and manage joined events',

        'Edit and delete events created by the user',

        'Protected routes for event management features',

        'Manage user profile information',

        'Display event participation information',

        'Provide contextual success and error notifications',

        'Responsive interface for desktop, tablet, and mobile devices',
      ],
    },

    techStack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],

      backend: ['Node.js', 'Express.js', 'REST API'],

      database: ['MongoDB'],

      authentication: ['Better Auth', 'Google OAuth', 'JWT'],

      tools: ['Lucide React', 'Sonner', 'Vercel', 'Render', 'Git', 'GitHub'],
    },

    image: socialBridge,

    liveUrl: 'https://social-bridge-client.vercel.app/',

    githubClientUrl: 'https://github.com/fayzur030/social-bridge-client',
    githubServerUrl: 'https://github.com/fayzur030/social-bridge-server',

    challenges: [
      'Integrating Better Auth with a separate Express.js backend',

      'Implementing Google OAuth authentication',

      'Managing authenticated user information across protected pages',

      'Associating joined events with the correct user',

      'Building event creation, editing, and deletion workflows',

      'Managing event participation through MongoDB collections',

      'Handling event dates and upcoming event filtering',

      'Creating a consistent and responsive community-focused interface',
    ],

    futureImprovements: [
      'Event registration capacity and participant limits',

      'Event cancellation and participation status management',

      'Event organizer profile and public information',

      'Participant lists for individual events',

      'Event reminders and notification system',

      'Advanced event search and filtering',

      'Event reviews and community feedback',

      'Social sharing for community events',

      'Event participation analytics',

      'Admin dashboard for managing events and users',
    ],
  },

  // =========================================================
  // BAZARDOR
  // =========================================================

  'bazar-dor': {
    slug: 'bazar-dor',
    title: 'BazarDor',
    tagline: 'Know Your Market, Make Smarter Choices.',

    description:
      'A Bengali marketplace information platform designed to help people explore market prices and make informed purchasing decisions. Built with a responsive interface and Bengali-first user experience, BazarDor makes market information easier to access.',

    overview: {
      problem:
        'Consumers often struggle to find accessible and organized market price information before shopping. BazarDor aims to make market information easier to explore through a user-friendly platform designed for Bengali-speaking users.',

      features: [
        'Explore market price information through an organized interface',

        'Browse products and their available market information',

        'Navigate Bengali content with a localized user experience',

        'Access market information through a responsive interface',

        'Use authentication features powered by Better Auth',

        'Receive contextual feedback through toast notifications',

        'Explore market information on desktop, tablet, and mobile devices',
      ],
    },

    techStack: {
      frontend: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HeroUI'],

      backend: ['Next.js API Routes'],

      database: ['MongoDB'],

      authentication: ['Better Auth'],

      tools: ['Lucide React', 'Vercel', 'Git', 'GitHub'],
    },

    image: bazarDor,

    liveUrl: 'https://bazar-dor-sigma.vercel.app',

    challenges: [
      'Designing a Bengali-first interface with readable typography',

      'Creating a consistent visual experience for market information',

      'Building a responsive layout for different screen sizes',

      'Organizing product and market information for easy discovery',
    ],

    futureImprovements: [
      'Historical market price tracking and comparison',

      'Price trend visualization through interactive charts',

      'Location-based market price discovery',

      'Price change notifications for selected products',

      'Advanced product search and category filtering',

      'Community-driven market price submissions',
    ],
  },

  // =========================================================
  // BANGLA SANGBAD
  // =========================================================

  'bangla-sangbad': {
    slug: 'bangla-sangbad',
    title: 'Bangla Sangbad',
    tagline: 'বাংলা সংবাদ — আপনার বিশ্বস্ত সংবাদমাধ্যম',

    description:
      'A modern Bengali news platform built to make discovering and reading news easier. It provides an organized news browsing experience with category-based navigation, article discovery, and a responsive interface designed for Bengali readers.',

    overview: {
      problem:
        'Readers need a convenient way to discover news across different categories in their native language. A cluttered layout or inconsistent reading experience can make finding relevant information difficult, particularly on mobile devices.',

      features: [
        'Browse news articles across different categories',

        'Discover the latest and featured news stories',

        'Search for relevant news articles',

        'Read detailed news articles through dedicated pages',

        'Enjoy a responsive interface optimized for Bengali content',

        'Authenticate users with Better Auth',

        'Retrieve news data through a separate REST API',

        'Receive contextual toast notifications through Sonner',
      ],
    },

    techStack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],

      backend: ['Node.js', 'Express.js', 'REST API'],

      database: ['MongoDB'],

      authentication: ['Better Auth'],

      tools: ['Sonner', 'Vercel', 'Git', 'GitHub'],
    },

    image: banglaSanbad,

    liveUrl: 'https://bangla-sangbad.vercel.app',

    challenges: [
      'Designing a readable and responsive interface for Bengali news content',

      'Integrating the frontend with a separate Express.js REST API',

      'Managing news data retrieved from MongoDB',

      'Handling authentication within the news platform',

      'Maintaining a consistent reading experience across screen sizes',
    ],

    futureImprovements: [
      'Advanced search with category and date filters',

      'Bookmarking functionality for saving articles',

      'Breaking news notifications',

      'Reader comments and engagement features',

      'Personalized news recommendations',

      'Improved article metadata and SEO',
    ],
  },

  // =========================================================
  // FIT LOG
  // =========================================================

  'fit-log': {
    slug: 'fit-log',
    title: 'Fit Log',
    tagline: 'Track Your Fitness. Build Better Habits.',

    description:
      'A fitness tracking application designed to help users manage their fitness journey, monitor workout activities, and maintain a consistent exercise routine. Built with a responsive interface to provide a smooth and user-friendly fitness tracking experience.',

    overview: {
      problem:
        'Maintaining a consistent fitness routine can be challenging without a convenient way to organize workout activities and monitor progress. Fit Log aims to simplify fitness management by providing an organized platform for tracking workouts and building healthier habits.',

      features: [
        'Track and manage workout activities',

        'Organize fitness information through a structured interface',

        'Monitor workout progress and maintain exercise consistency',

        'Explore fitness information through a clean dashboard',

        'Navigate a responsive interface across desktop and mobile devices',

        'Manage fitness activities through an intuitive user experience',
      ],
    },

    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS'],

      backend: ['Node.js', 'Express.js', 'REST API'],

      database: ['MongoDB'],

      authentication: [],

      tools: ['Vercel', 'Git', 'GitHub'],
    },

    image: fit_log,

    liveUrl: 'https://fit-log-mu.vercel.app',

    challenges: [
      'Designing a clean and user-friendly fitness tracking interface',

      'Organizing workout information for easy management',

      'Building a responsive layout for different screen sizes',

      'Connecting the frontend with backend API endpoints',

      'Managing fitness data through MongoDB',
    ],

    futureImprovements: [
      'Personalized workout plans based on fitness goals',

      'Visual workout progress tracking with interactive charts',

      'Daily and weekly fitness activity summaries',

      'Workout history with advanced filtering options',

      'Goal setting and progress notifications',

      'Personalized fitness statistics and analytics',
    ],
  },
}
