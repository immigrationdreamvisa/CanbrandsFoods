import { SpecialtyDiet } from '../types';

export const SPECIALTY_DIETS: SpecialtyDiet[] = [
  {
    id: 'gluten-free',
    name: 'Gluten-Free',
    badge: 'CORE FACILITY MANDATE',
    headline: 'Dedicated 100% gluten-free manufacturing environment.',
    description: 'Every square foot of our 35,000 sq. ft. facility is strictly dedicated to gluten-free manufacturing. We enforce rigorous incoming raw-material testing, strict supplier verification, and ongoing finished product validation to ensure total confidence.',
    standardsNote: 'Facility standard is strictly compliant with GFCO and regulatory thresholds (tested under 10 ppm, well below Health Canada / FDA 20 ppm thresholds).',
    targetApplications: ['Artisan sandwich breads', 'Tortillas & flat wraps', 'Pizza crusts & pinsa', 'Dry mixes & breadcrumbs'],
    manufacturingFocus: 'Dedicated zero-gluten facility infrastructure with validated air-filtration and swab protocols.'
  },
  {
    id: 'allergen-free',
    name: 'Allergen-Free & Segregated',
    badge: 'CONTROLLED ALLERGEN LINES',
    headline: 'Disciplined segregation and line validation for allergen-sensitive formulations.',
    description: 'We manage product runs with comprehensive allergen control plans, segregated storage zones, dedicated staging tools, and validated CIP (clean-in-place) / dry sanitize cycles to prevent unintended cross-contact.',
    standardsNote: 'Individual allergen-free specifications (e.g. peanut-free, tree nut-free, egg-free, dairy-free) are assessed and validated on a project-by-project basis.',
    targetApplications: ['School-safe snack baked goods', 'Top-9 allergen-free snack bars', 'Dairy-free dinner rolls'],
    manufacturingFocus: 'Zoned ingredient staging, color-coded tooling, and rapid allergen lateral flow strip testing.'
  },
  {
    id: 'non-gmo',
    name: 'Non-GMO',
    badge: 'SOURCE VERIFIED',
    headline: 'Identity-preserved grains, starches, and functional oils.',
    description: 'We collaborate closely with certified ingredient suppliers to source identity-preserved starches (tapioca, potato, arrowroot) and ancient grains that meet strict non-genetically modified organism standards.',
    standardsNote: 'Ingredient traceability documents and certificates of analysis (COAs) are logged and maintained for Non-GMO Project verification audits.',
    targetApplications: ['Clean-label artisan loaves', 'Corn & cassava wraps', 'Heritage grain flatbreads'],
    manufacturingFocus: 'Audited supplier chain verification with batch-level certificate traceability.'
  },
  {
    id: 'organic',
    name: 'Organic',
    badge: 'COMPLIANT SOURCING',
    headline: 'Organic certified ingredient handling and segregated batch execution.',
    description: 'Our team assists brands in formulating and manufacturing with certified organic flours, sweeteners, and inclusions, maintaining strict batch separation and audit-ready records.',
    standardsNote: 'Subject to specific production scheduling, line clearance, and organic certifier audit alignment.',
    targetApplications: ['Organic grain loaves', 'Sprouted grain tortillas', 'Specialty pastry crusts'],
    manufacturingFocus: 'Clear chain of custody, validated sanitation flushes, and dedicated organic staging.'
  },
  {
    id: 'vegan',
    name: 'Vegan & Plant-Based',
    badge: '100% PLANT SOURCED',
    headline: 'Dairy-free, egg-free formulations with remarkable rise and texture.',
    description: 'Overcoming the challenge of baking without eggs and dairy is our specialty. We leverage plant proteins (pea, faba, flax) and clean plant fibers to achieve tender mouthfeel, moist crumb, and golden crust coloration.',
    standardsNote: 'Formulated completely free of animal-derived processing aids, enzymes, dairy solids, or honey.',
    targetApplications: ['Plant-based sandwich bread', 'Brioche-style buns without eggs/dairy', 'Vegan chocolate brownies'],
    manufacturingFocus: 'Plant-protein emulsification systems and egg-replacer moisture control.'
  },
  {
    id: 'keto',
    name: 'Keto Friendly',
    badge: 'HIGH FIBER / HEALTHY FATS',
    headline: 'High-fat, ultra-low net carbohydrate baking solutions.',
    description: 'Specialized formulation using almond flour, coconut flour, flaxseed, psyllium husk, and modified resistant wheat starches/tapioca to deliver authentic bread experience while maintaining ketogenic macros.',
    standardsNote: 'Calculated nutritional profiles and third-party laboratory macronutrient testing support available.',
    targetApplications: ['Keto burger buns', 'Zero net carb wraps', 'Low-carb pizza bases'],
    manufacturingFocus: 'Resistant starch handling and high-oil dough emulsification.'
  },
  {
    id: 'low-carb',
    name: 'Low Carb',
    badge: 'MACRO-BALANCED',
    headline: 'Controlled glycemic impact with natural dietary fibers.',
    description: 'Designed for consumer lifestyle brands focusing on blood sugar control, diabetic-friendly diets, and sustained energy without heavy starch loads.',
    standardsNote: 'Requires tailored dough conditioning to ensure machinability on commercial sheeting lines.',
    targetApplications: ['High-protein sandwich breads', 'Fiber-rich flatbreads', 'Low-GI morning muffins'],
    manufacturingFocus: 'Insoluble and prebiotic soluble fiber dough stabilization.'
  },
  {
    id: 'paleo',
    name: 'Paleo',
    badge: 'GRAIN-FREE GRAINS',
    headline: 'Strictly grain-free, legume-free, and refined-sugar-free recipes.',
    description: 'We develop grain-free baked items using cassava, almond flour, arrowroot, and coconut nectar to cater to strict ancestral nutrition protocols without compromising commercial shelf life.',
    standardsNote: 'Manufactured without grains, soy, corn, peanuts, or synthetic preservatives.',
    targetApplications: ['Cassava flour tortillas', 'Grain-free pizza crusts', 'Almond flour snack cookies'],
    manufacturingFocus: 'Dense nut flour dough handling and specialized moisture regulation.'
  },
  {
    id: 'kosher',
    name: 'Kosher',
    badge: 'RABBINICALLY SUPERVISED',
    headline: 'Kosher certified production capability under recognized supervision.',
    description: 'Canbrands operates under reputable rabbinical supervision (such as COR Kosher), supporting kosher-certified production runs for Pareve and Dairy product lines.',
    standardsNote: 'All ingredients, processing aids, and sanitation chemicals must meet supervised Kosher standards.',
    targetApplications: ['Challah-style gluten-free braids', 'Kosher salad croutons', 'Retail sandwich loaves'],
    manufacturingFocus: 'Scheduled kosher production batches with rabbinical oversight and documented segregation.'
  }
];
