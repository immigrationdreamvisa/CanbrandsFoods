export interface DevelopmentStage {
  step: string;
  name: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  scientificFocus: string;
}

export const DEVELOPMENT_STAGES: DevelopmentStage[] = [
  {
    step: '01',
    name: 'IDEA',
    subtitle: 'Concept Exploration & Feasibility Assessment',
    description: 'We evaluate your product vision against commercial manufacturing realities: ingredient functionality, shelf-life targets, pricing goals, target certifications, and required production formats.',
    deliverables: [
      'Preliminary ingredient feasibility audit',
      'Target nutritional & allergen parameter definition',
      'Commercial viability & margin model review',
      'Initial benchtop development scope'
    ],
    scientificFocus: 'Screening starches, fiber networks, and hydrocolloids to replace gluten matrix structure.'
  },
  {
    step: '02',
    name: 'RECIPE',
    subtitle: 'Formulation & Benchtop Prototypes',
    description: 'Our food development specialists craft laboratory benchtop prototypes in our test kitchen, balancing dough rheology, crumb elasticity, moisture retention, and sensory profiles.',
    deliverables: [
      'Benchtop prototype samples for taste & texture approval',
      'Ingredient cost breakdown and supplier sourcing list',
      'Nutritional facts panel draft and allergen matrix',
      'Sensory scoring against benchmark products'
    ],
    scientificFocus: 'Optimizing starch gelatinization curves and crumb moisture retention over shelf-life.'
  },
  {
    step: '03',
    name: 'REFINEMENT',
    subtitle: 'Scaling to Commercial Equipment',
    description: 'Translating a kitchen-scale recipe to industrial continuous mixers, depositors, and rack ovens. We adjust dough hydration, proofing times, bake curves, and packaging barrier specifications.',
    deliverables: [
      'Pilot line trial run on commercial machinery',
      'Machinability stress testing on sheeting & slicing lines',
      'Accelerated shelf-life and moisture migration evaluation',
      'Finalized Commercial Master Batch Sheet'
    ],
    scientificFocus: 'Testing shear tolerance during high-speed mechanical dough handling and proofing.'
  },
  {
    step: '04',
    name: 'PRODUCTION',
    subtitle: 'Commercial Rollout & Quality Integration',
    description: 'Full commercial production in our dedicated gluten-free plant with integrated quality controls, metal detection, lot-level traceability, and coordinated release protocols.',
    deliverables: [
      'Standard Operating Procedures (SOP) established',
      'Certificate of Analysis (COA) generation per batch',
      'Packaging line commissioning & barcode verification',
      'Ongoing continuous improvement and yield optimization'
    ],
    scientificFocus: 'Statistical process control across mixing temperature, bake kill-step, and moisture levels.'
  }
];

export interface TurnkeyService {
  id: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  keyBenefits: string[];
}

export const TURNKEY_SERVICES: TurnkeyService[] = [
  {
    id: 'sourcing',
    stepNumber: '01',
    title: 'Ingredient Sourcing',
    shortDesc: 'Vetted supplier network for specialty starches, non-GMO grains, and allergen-free inclusions.',
    fullDesc: 'We source high-grade specialty ingredients at scale through our established network of audited suppliers, securing competitive volume pricing, continuous supply, and certified gluten-free documentation.',
    keyBenefits: ['Volume ingredient purchasing power', 'Strict supplier COA verification', 'Non-GMO and organic traceability documentation']
  },
  {
    id: 'product-mfg',
    stepNumber: '02',
    title: 'Commercial Manufacturing',
    shortDesc: 'Dedicated gluten-free production across bread, tortillas, crusts, and dry blends.',
    fullDesc: 'Flexible batch and continuous manufacturing in our 35,000 sq. ft. facility with segregated production lines, high-speed automated slicing, and modified atmosphere packaging.',
    keyBenefits: ['Dedicated 100% gluten-free facility', 'Segregated production lines', 'Flexible run sizes tailored to growth stages']
  },
  {
    id: 'quality',
    stepNumber: '03',
    title: 'Quality Management',
    shortDesc: 'BRCGS / GFSI standards, HACCP oversight, and rigorous in-house lab verification.',
    fullDesc: 'Comprehensive quality management embedded into every production run, including raw ingredient quarantine, in-process moisture and weight checks, metal detection, and ELISA allergen testing.',
    keyBenefits: ['BRCGS audited food safety systems', 'In-house ELISA gluten testing (<10 ppm)', 'Full lot traceability within 2 hours']
  },
  {
    id: 'identification',
    stepNumber: '04',
    title: 'GS1 & Regulatory Barcoding',
    shortDesc: 'Product identification, UPC/GTIN coordination, and compliance assistance.',
    fullDesc: 'We assist with proper GS1 Canadian/US barcode assignment, retail case coding, outer shipper labeling, and review of mandatory Canadian and US nutritional fact panels.',
    keyBenefits: ['GS1-compliant GTIN-12 / GTIN-14 case barcodes', 'Bilingual English/French packaging review for Canada', 'US FDA Food Labeling compliance alignment']
  },
  {
    id: 'orders',
    stepNumber: '05',
    title: 'Order Processing',
    shortDesc: 'Streamlined purchase order coordination and inventory synchronization.',
    fullDesc: 'Our dedicated customer operations team coordinates directly with your inventory planners or retail distributor portals (EDI) to confirm lead times, scheduling, and batch releases.',
    keyBenefits: ['EDI order integration & PO management', 'Clear lead-time communication', 'Batch documentation and release paperwork']
  },
  {
    id: 'shipping',
    stepNumber: '06',
    title: 'Shipping Logistics & Cross-Border',
    shortDesc: 'Temperature-controlled logistics, cross-docking, and US customs clearance support.',
    fullDesc: 'Conveniently located in Mississauga, Ontario adjacent to major Canadian highway corridors and border crossings. We arrange ambient, refrigerated, or frozen freight, plus documentation for export.',
    keyBenefits: ['Strategic Greater Toronto Area logistics hub', 'Ambient and frozen shipping capabilities', 'Customs documentation & FDA prior notice assistance']
  }
];
