export interface ClientInfo {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  industry?: string;
  companySize?: string;
}

export interface ProjectOverview {
  primaryObjective?: string;
  problemSolving?: string;
  targetAudience?: string;
  expectedImpact?: string;
  isNewProject?: string;
  existingSystems?: string;
  projectPrompt?: string;
}

export interface ScopeOfWork {
  coreDeliverables?: string;
  mandatoryFeatures?: string;
  projectCompletion?: string;
  techStack?: string;
  frameworks?: string;
  performanceRequirements?: string;
  securityCompliance?: string;
  hostingEnvironment?: string;
  brandGuidelines?: string;
  designAssets?: string;
  uiUxLevel?: string;
  accessibilityStandards?: string;
  servicesRequired?: string[];
}

export interface Timeline {
  desiredStartDate?: string;
  deadline?: string;
  criticalDates?: string;
  milestones?: string;
  mvpDefinition?: string;
  interimDeliverables?: string;
}

export interface Resources {
  primaryContact?: string;
  keyStakeholders?: string;
  otherTeamMembers?: string;
  approvalProcess?: string;
  accessRequired?: string;
  existingDocumentation?: string;
  projectManagementTools?: string;
  communicationChannels?: string;
  handoverSession?: string;
  domainExperts?: string;
}

export interface Constraints {
  techLimitations?: string;
  browserCompatibility?: string;
  legacySystems?: string;
  dataPrivacy?: string;
  budgetRange?: string;
  budgetFlexibility?: string;
  costConstraints?: string;
  thirdPartyVendors?: string;
  teamDependencies?: string;
  regulatoryApprovals?: string;
}

export interface Quality {
  acceptanceCriteria?: string;
  testingMethodology?: string;
  codeQualityStandards?: string;
  definitionOfDone?: string;
  codeDocumentation?: string;
  apiDocumentation?: string;
  userManuals?: string;
  architectureDocumentation?: string;
}

export interface PostLaunch {
  ongoingMaintenance?: string;
  supportModel?: string;
  productionSupport?: string;
  futureEnhancements?: string;
  scalabilityPlans?: string;
  upcomingChanges?: string;
}

export interface RiskManagement {
  knownRisks?: string;
  dependencyRisks?: string;
  contingencyPlan?: string;
  successMetrics?: string;
  kpis?: string;
  mustHaveVsNiceToHave?: string;
}

export interface LegalCompliance {
  ipOwnership?: string;
  licensingRestrictions?: string;
  ndaRequirements?: string;
  industryRegulations?: string;
  dataProtectionLaws?: string;
  auditRequirements?: string;
}

export interface AdditionalInfo {
  competitorReferences?: string;
  caseStudies?: string;
  successDefinition?: string;
  primaryConcerns?: string;
  failureFactors?: string;
  additionalNotes?: string;
}

export interface FormData {
  clientInfo: ClientInfo;
  projectOverview: ProjectOverview;
  scopeOfWork: ScopeOfWork;
  timeline: Timeline;
  resources: Resources;
  constraints: Constraints;
  quality: Quality;
  postLaunch: PostLaunch;
  riskManagement: RiskManagement;
  legalCompliance: LegalCompliance;
  additionalInfo: AdditionalInfo;
}
