import { QualityCertification } from '../types';

export const QUALITY_CERTIFICATIONS: QualityCertification[] = [
  {
    id: 'gfsi-brcgs',
    title: 'BRCGS Global Standard for Food Safety',
    issuer: 'GFSI Benchmarked Audit Scheme',
    category: 'Food Safety Management',
    description: 'Our facility operates under rigorous BRCGS (British Retail Consortium Global Standards) guidelines—recognized worldwide under the Global Food Safety Initiative (GFSI). This certification validates our commitment to senior management commitment, hazard analysis, environmental hygiene, and continuous quality improvement.',
    protocolHighlights: [
      'Comprehensive pre-requisite sanitation and pest control programs',
      'Full upward and downward batch traceability within 2 hours',
      'Annual third-party GFSI benchmarking audits',
      'Foreign material detection via inline dual-frequency metal detectors and X-ray screening'
    ],
    status: 'Certified Facility'
  },
  {
    id: 'gluten-free-dedicated',
    title: 'Dedicated Gluten-Free Facility Verification',
    issuer: 'Gluten-Free Certification Organization (GFCO) Compliant',
    category: 'Allergen Integrity',
    description: 'Canbrands is a 100% dedicated gluten-free facility. Unlike co-manufacturers that merely run washdowns between wheat and gluten-free shifts, no gluten-containing grains (wheat, barley, rye, triticale) ever enter our building. This eliminates airborne flour contamination at the root.',
    protocolHighlights: [
      'Strict zero-gluten policy for all incoming raw ingredients and packaging',
      'Quantitative ELISA testing on raw materials and finished lots (<10 ppm)',
      'Continuous air-filtration and positive-pressure clean zones',
      'Dedicated equipment, utensils, mixing bowls, and pans'
    ],
    status: '100% Dedicated Zero-Gluten'
  },
  {
    id: 'haccp-cfia',
    title: 'HACCP & CFIA Safe Food for Canadians Licensed',
    issuer: 'Canadian Food Inspection Agency (CFIA)',
    category: 'Regulatory Licensing',
    description: 'We hold a full Safe Food for Canadians (SFCR) license granted by the Canadian Food Inspection Agency, adhering to strict Preventive Control Plans (PCP) and international Hazard Analysis Critical Control Points principles.',
    protocolHighlights: [
      'Scientifically validated CCPs (Critical Control Points) for baking kill-steps and cooling',
      'Documented temperature logs, water activity monitoring, and moisture control',
      'Licensed for interprovincial trade across all Canadian provinces and territories',
      'Ongoing regulatory inspection oversight and audit readiness'
    ],
    status: 'CFIA Licensed & Audited'
  },
  {
    id: 'fda-crossborder',
    title: 'US FDA Food Facility Registration & FSVP Support',
    issuer: 'United States Food and Drug Administration',
    category: 'International Trade',
    description: 'Canbrands is a registered foreign food facility with the United States FDA. We support Canadian and US food brands seeking seamless cross-border distribution under the Food Safety Modernization Act (FSMA) Foreign Supplier Verification Program.',
    protocolHighlights: [
      'FDA facility registration with active DUNS verification',
      'FSMA compliant Preventive Controls Qualified Individual (PCQI) on staff',
      'US-compliant nutrition fact panel formatting and allergen disclosures',
      'Experienced logistics coordination for US customs clearance'
    ],
    status: 'FDA Registered & FSMA Compliant'
  },
  {
    id: 'kosher-cor',
    title: 'Kosher Certification',
    issuer: 'COR – Kashruth Council of Canada',
    category: 'Religious Dietary Standards',
    description: 'We partner with the Kashruth Council of Canada (COR), one of the most respected rabbinical supervision agencies in North America, to produce certified Kosher Pareve and Kosher Dairy bakery products.',
    protocolHighlights: [
      'Strict verification of kosher raw ingredients and processing aids',
      'Documented rabbinical inspections and production seal coordination',
      'Segregated kosher production runs tailored to brand specifications',
      'Clear packaging authorization and labeling review'
    ],
    status: 'COR Supervised Runs'
  }
];
