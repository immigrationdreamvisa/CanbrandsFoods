import { ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'bread-buns',
    name: 'Bread & Buns',
    tagline: 'Artisanal gluten-free sandwich loaves, artisan baguettes, and specialty burger buns.',
    description: 'Produced in our dedicated gluten-free facility with customized crumb structure, moisture retention, and crust texture tailored for retail, foodservice, and co-packing partners.',
    capabilities: [
      'Sliced sandwich loaves (White, Multi-Grain, Seeded, Brioche-style)',
      'Gourmet burger & slider buns with soft, resilient crumb',
      'Artisan dinner rolls and hoagie rolls',
      'High-speed slicing, bagging, and tamper-evident packaging'
    ],
    formats: ['Fresh wholesale', 'Frozen thaw-and-serve', 'MAP (Modified Atmosphere Packaging)'],
    specialtyAttributes: ['Certified Gluten-Free', 'Dairy-Free Options', 'Non-GMO Formulations', 'Kosher Certified'],
    colorAccent: '#2457E7',
    iconType: 'bread'
  },
  {
    id: 'tortillas-wraps',
    name: 'Tortillas & Wraps',
    tagline: 'Pliable, tear-resistant gluten-free tortillas and specialty flat wraps.',
    description: 'Formulated to bend and roll without cracking, using proprietary starch and grain blends that maintain flexibility both warm and chilled.',
    capabilities: [
      'Traditional white corn & whole-grain corn tortillas',
      'Flexible flour-style gluten-free wraps (6", 8", 10", 12")',
      'Vegetable-infused wraps (Spinach, Tomato-Basil, Beet)',
      'Custom recipe rollouts and diameter specifications'
    ],
    formats: ['Retail multi-packs', 'Foodservice bulk stacks', 'Ambient shelf-stable & frozen'],
    specialtyAttributes: ['Gluten-Free', 'Vegan / Plant-Based', 'Allergen-Controlled', 'Clean Label'],
    colorAccent: '#C9F36A',
    iconType: 'tortilla'
  },
  {
    id: 'pie-crusts',
    name: 'Pie Crusts & Pastry Shells',
    tagline: 'Flaky, buttery gluten-free tart and pie shells ready for sweet or savoury fillings.',
    description: 'Crafted to achieve authentic laminated flakiness without gluten. Ideal for commercial bakeries, foodservice operators, and branded freezer-aisle retail products.',
    capabilities: [
      '9" and 10" pre-formed deep-dish and standard pie shells',
      'Individual tart shells and hand-pie crust rounds',
      'Graham-style and cookie-crumb pressed pie bases',
      'Savoury pot pie crust toppers and bases'
    ],
    formats: ['Oven-safe foil tins', 'Pre-baked or par-baked', 'Bulk foodservice cases'],
    specialtyAttributes: ['Gluten-Free', 'Kosher (Dairy or Pareve)', 'Nut-Free Facility Safe'],
    colorAccent: '#2457E7',
    iconType: 'pie'
  },
  {
    id: 'pizza-crusts',
    name: 'Pizza Crusts & Flatbread',
    tagline: 'Crisp, blistered gluten-free pizza crusts, focaccia, and artisan flatbreads.',
    description: 'Engineered for optimal oven rise, structural integrity under heavy sauces and toppings, and signature pizzeria crunch.',
    capabilities: [
      'Par-baked round crusts (8", 10", 12", 14")',
      'Artisan rectangular flatbreads and Roman-style pinsa bases',
      'Cauliflower, ancient grain, and vegetable-blend crust options',
      'Custom seasoning profiles, herbs, and thickness adjustments'
    ],
    formats: ['Par-baked frozen', 'Oven-ready shrink-wrapped with cardboard circle', 'Bulk foodservice stack packs'],
    specialtyAttributes: ['Gluten-Free', 'Keto / Low-Carb Blends', 'Vegan Options', 'Non-GMO'],
    colorAccent: '#C9F36A',
    iconType: 'pizza'
  },
  {
    id: 'croutons-breadcrumbs',
    name: 'Croutons & Breadcrumbs',
    tagline: 'Golden toasted gluten-free croutons, coating crumbs, and stuffing mixes.',
    description: 'Baked from our own dedicated gluten-free loaves, seasoned to perfection, and tumbled or milled to exact size specifications.',
    capabilities: [
      'Gourmet seasoned salad croutons (Garlic & Herb, Caesar, Olive Oil)',
      'Fine, medium, and coarse gluten-free breadcrumbs',
      'Panko-style crispy coating crumbs for frying and baking',
      'Holiday stuffing cubes and dehydrated bread mix bases'
    ],
    formats: ['Retail stand-up pouches', 'Club-store canisters', 'Industrial bulk sacks (25 lb / 50 lb)'],
    specialtyAttributes: ['Gluten-Free', 'Allergen-Segregated', 'Custom Herb & Spice Coating'],
    colorAccent: '#2457E7',
    iconType: 'crouton'
  },
  {
    id: 'dry-blends',
    name: 'Dry Blends & Baking Mixes',
    tagline: 'Precision batching, blending, and packaging of specialty flour blends.',
    description: 'Our segregated dry blending room ensures accurate ratio control and homogeneous dispersion of starches, functional gums, leavening agents, and specialty inclusions.',
    capabilities: [
      'All-purpose 1-to-1 gluten-free flour replacements',
      'Commercial pancake, waffle, and quick-bread dry mixes',
      'Custom proprietary batter and coating formulas',
      'Batch-size blending from pilot runs to multi-pallet volumes'
    ],
    formats: ['Retail box with inner liner', 'Stand-up gusseted bags', '20–50 kg industrial bags'],
    specialtyAttributes: ['Dedicated Cleanroom Blending', 'Strict Allergen Isolation', 'Consistent Density & Mesh'],
    colorAccent: '#14223B',
    iconType: 'blends'
  },
  {
    id: 'sweet-treats',
    name: 'Sweet Treats & Specialty Bakery',
    tagline: 'Decadent gluten-free cookies, brownies, muffins, and seasonal baked goods.',
    description: 'Rich flavor, perfect crumb, and excellent shelf-stability without compromising texture or mouthfeel.',
    capabilities: [
      'Gourmet soft-baked & crispy cookies',
      'Fudgy brownies and blondie bars (individually wrapped or tray packs)',
      'Specialty snack cakes, loaf cakes, and muffins',
      'Seasonal holiday specialties and brand-exclusive creations'
    ],
    formats: ['Flow-wrapped single-serve', 'Retail clamshells', 'Bulk frozen foodservice trays'],
    specialtyAttributes: ['Gluten-Free', 'Dairy-Free & Vegan Recipes', 'Kosher Certified'],
    colorAccent: '#2457E7',
    iconType: 'sweet'
  }
];
