export type Sector = 
  | 'Enterprise AI'
  | 'Cybersecurity'
  | 'FinTech & Payments'
  | 'HealthTech & Bio'
  | 'Supply Chain & Logistics'
  | 'CleanTech & Energy'
  | 'DevOps & Cloud Infra';

export type OwnershipType = 
  | 'Founder-Led'
  | 'PE Sponsor-Backed'
  | 'VC Series B/C'
  | 'Public Carve-Out'
  | 'Public (Listed)'
  | 'Bootstrap';

export type DealReadiness = 
  | 'Immediate (Active Process)'
  | 'Approachable (Warm Intro)'
  | 'Stealth (Unsolicited)'
  | 'Pre-Auction Market Check';

export type DealStage = 
  | 'Longlist'
  | 'Screening'
  | 'Initial DD & Valuation'
  | 'IOI Submitted'
  | 'Confirmatory DD'
  | 'Closing & SPA';

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Watchlist';

export interface FinancialYear {
  year: string;
  revenue: number;
  ebitda: number;
  grossProfit: number;
  fcf: number;
}

export interface RiskItem {
  id: string;
  category: 'Regulatory' | 'Customer Concentration' | 'Tech Debt' | 'Key-Man' | 'Valuation Gap';
  severity: 'High' | 'Medium' | 'Low';
  title: string;
  description: string;
  mitigation: string;
}

export interface SynergyItem {
  id: string;
  type: 'Revenue' | 'Cost';
  title: string;
  annualValueM: number;
  timeToRealizeMonths: number;
  difficulty: 'Low' | 'Medium' | 'High';
  description: string;
}

export interface TargetCompany {
  id: string;
  name: string;
  codeName: string;
  ticker?: string;
  foundedYear: number;
  headcount: number;
  sector: Sector;
  subSector: string;
  headquarters: {
    city: string;
    country: string;
    region: 'North America' | 'EMEA' | 'APAC' | 'LATAM';
  };
  ownership: OwnershipType;
  dealReadiness: DealReadiness;
  
  tagline: string;
  executiveSummary: string;
  investmentThesis: string;
  keyCustomers: string[];
  techStack: string[];
  patentsCount: number;

  financials: {
    arr: number;
    revenueLTM: number;
    revenueGrowthYoY: number;
    grossMargin: number;
    ebitdaLTM: number;
    ebitdaMargin: number;
    fcfLTM: number;
    ruleOf40: number;
    netDollarRetention: number;
    cacPaybackMonths: number;
    ltvCac: number;
    customerCount: number;
    top3CustomerConcentration: number;
  };

  valuation: {
    evArrMultiple: number;
    evEbitdaMultiple: number;
    targetEnterpriseValue: number;
    dcfImpliedEv: number;
    precedentTransactionMultiple: number;
    suggestedOfferRange: {
      low: number;
      midpoint: number;
      high: number;
    };
  };

  strategicFit: {
    overallScore: number;
    techStackSynergy: number;
    marketExpansion: number;
    culturalCompatibility: number;
    talentIPRetention: number;
    potentialSynergiesRunRateM: number;
  };

  historicalFinancials: FinancialYear[];
  risks: RiskItem[];
  synergies: SynergyItem[];

  logoColor: string;
  logoAccent: string;
}

export interface PipelineDeal {
  id: string;
  targetId: string;
  stage: DealStage;
  priority: PriorityLevel;
  dealLead: string;
  addedDate: string;
  nextMilestone: string;
  targetClosingDate: string;
  expectedValuationM: number;
  notes: string[];
  lastUpdated: string;
}

export interface AcquirerProfile {
  name: string;
  shortCode: string;
  marketCapM: number;
  annualRevenueM: number;
  ebitdaMargin: number;
  cashAndEquivalentsM: number;
  creditFacilityAvailableM: number;
  maxLeverageMultiple: number;
  strategicMandate: string;
  targetSectors: Sector[];
}

export interface ScreenerFilterState {
  searchQuery: string;
  sectors: Sector[];
  regions: ('North America' | 'EMEA' | 'APAC' | 'LATAM')[];
  ownershipTypes: OwnershipType[];
  dealReadiness: DealReadiness[];
  minArr: number;
  maxArr: number;
  minRevenueGrowth: number;
  minEbitdaMargin: number;
  minRuleOf40: number;
  maxEvArr: number;
  minStrategicFit: number;
  onlyHighSynergy: boolean;
}

export interface SynergySimulatorState {
  crossSellUptakePct: number;
  pricingPowerIncreasePct: number;
  cogsSavingsPct: number;
  sgaConsolidationPct: number;
  dealFinancing: {
    cashPct: number;
    equityPct: number;
    debtPct: number;
    debtInterestRatePct: number;
  };
}
