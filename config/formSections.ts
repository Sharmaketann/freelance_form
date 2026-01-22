export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'date' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  options?: string[];
  description?: string;
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

export const formSections: FormSection[] = [
  {
    id: 'clientInfo',
    title: "Let's start with your information",
    description: 'We need these details to get in touch with you',
    fields: [
      { name: 'companyName', label: 'Company Name', type: 'text', required: true, placeholder: 'Acme Inc.' },
      { name: 'contactName', label: 'Your Name', type: 'text', required: true, placeholder: 'John Doe' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'john@acme.com' },
      { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 000-0000' },
      { name: 'website', label: 'Company Website', type: 'url', placeholder: 'https://acme.com' },
      {
        name: 'industry',
        label: 'Industry',
        type: 'select',
        options: ['Technology', 'Healthcare', 'Finance', 'E-commerce', 'Education', 'Manufacturing', 'Real Estate', 'Other'],
        placeholder: 'Select your industry'
      },
      {
        name: 'companySize',
        label: 'Company Size',
        type: 'select',
        options: ['1-10 employees', '11-50 employees', '51-200 employees', '201-500 employees', '500+ employees'],
        placeholder: 'Select company size'
      },
    ],
  },
  {
    id: 'projectOverview',
    title: 'Project Overview',
    description: 'Help us understand your project at a high level',
    fields: [
      {
        name: 'primaryObjective',
        label: 'What is the primary objective of this project?',
        type: 'textarea',
        placeholder: 'E.g., Build a customer portal to streamline service requests...',
        description: 'Tell us what you want to achieve'
      },
      {
        name: 'problemSolving',
        label: 'What problem are we solving or what opportunity are we pursuing?',
        type: 'textarea',
        placeholder: 'Describe the challenge or opportunity...'
      },
      {
        name: 'targetAudience',
        label: 'Who is the target audience/end user?',
        type: 'textarea',
        placeholder: 'E.g., B2B clients, internal staff, general consumers...'
      },
      {
        name: 'expectedImpact',
        label: 'What is the expected business impact or ROI?',
        type: 'textarea',
        placeholder: 'E.g., Reduce support tickets by 30%, increase sales by 20%...'
      },
      {
        name: 'isNewProject',
        label: 'Is this a new project or enhancement to an existing system?',
        type: 'radio',
        options: ['New Project', 'Enhancement to Existing System', 'Combination of Both']
      },
      {
        name: 'existingSystems',
        label: 'Are there any existing systems/platforms we need to integrate with?',
        type: 'textarea',
        placeholder: 'E.g., Salesforce CRM, Stripe payments, internal APIs...'
      },
      {
        name: 'projectPrompt',
        label: 'What prompted this project?',
        type: 'textarea',
        placeholder: 'E.g., Market demand, competitor analysis, internal need...'
      },
    ],
  },
  {
    id: 'scopeOfWork',
    title: 'Scope of Work',
    description: 'Let us know what you need built',
    fields: [
      {
        name: 'coreDeliverables',
        label: 'What are the primary deliverables expected from this project?',
        type: 'textarea',
        placeholder: 'E.g., Web application, mobile app, API, admin dashboard...'
      },
      {
        name: 'mandatoryFeatures',
        label: 'Are there any specific features or functionalities that are mandatory?',
        type: 'textarea',
        placeholder: 'List must-have features...'
      },
      {
        name: 'projectCompletion',
        label: 'What constitutes "project completion" in your view?',
        type: 'textarea',
        placeholder: 'Describe what done looks like...'
      },
      {
        name: 'techStack',
        label: 'What technology stack is preferred or required?',
        type: 'textarea',
        placeholder: 'E.g., React, Node.js, PostgreSQL, AWS...'
      },
      {
        name: 'frameworks',
        label: 'Are there any specific frameworks, libraries, or platforms we must use?',
        type: 'textarea',
        placeholder: 'E.g., Next.js, Tailwind CSS, Stripe...'
      },
      {
        name: 'performanceRequirements',
        label: 'What are the performance requirements?',
        type: 'textarea',
        placeholder: 'E.g., Load time under 2 seconds, support 10K concurrent users...'
      },
      {
        name: 'securityCompliance',
        label: 'What are the security and compliance requirements?',
        type: 'textarea',
        placeholder: 'E.g., GDPR, SOC2, HIPAA, PCI-DSS...'
      },
      {
        name: 'hostingEnvironment',
        label: 'What hosting/deployment environment will be used?',
        type: 'select',
        options: ['AWS', 'Azure', 'Google Cloud Platform', 'Vercel', 'Netlify', 'On-premise', 'Not decided yet', 'Other']
      },
      {
        name: 'brandGuidelines',
        label: 'Is there an existing brand guideline or design system to follow?',
        type: 'radio',
        options: ['Yes, we have comprehensive guidelines', 'Yes, we have basic guidelines', 'No, we need help creating one', 'Not applicable']
      },
      {
        name: 'designAssets',
        label: 'Are wireframes/mockups already prepared, or do we need to create them?',
        type: 'radio',
        options: ['We have complete designs ready', 'We have rough wireframes', 'We need you to create them', 'Not sure yet']
      },
      {
        name: 'uiUxLevel',
        label: 'What level of UI/UX work is expected?',
        type: 'select',
        options: ['Basic functionality', 'Standard professional design', 'Premium custom design', 'World-class award-winning design']
      },
      {
        name: 'accessibilityStandards',
        label: 'Are there any accessibility standards to meet?',
        type: 'textarea',
        placeholder: 'E.g., WCAG 2.1 AA, ADA compliance...'
      },
      {
        name: 'servicesRequired',
        label: 'Which services are in scope? (Select all that apply)',
        type: 'checkbox',
        options: [
          'Frontend Development',
          'Backend Development',
          'Database Design & Implementation',
          'API Development/Integration',
          'UI/UX Design',
          'Mobile App Development (iOS/Android)',
          'DevOps/Infrastructure Setup',
          'Cloud Architecture',
          'Testing (Unit/Integration/E2E)',
          'QA & Bug Fixing',
          'Documentation (Technical/User)',
          'Performance Optimization',
          'Security Audit/Implementation',
          'SEO Optimization',
          'Analytics Integration',
          'Third-party Integrations',
          'Content Management',
        ]
      },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline & Milestones',
    description: 'When do you need this completed?',
    fields: [
      {
        name: 'desiredStartDate',
        label: 'What is the desired project start date?',
        type: 'date',
        placeholder: 'Select a date'
      },
      {
        name: 'deadline',
        label: 'What is the deadline for project completion?',
        type: 'date',
        placeholder: 'Select a date'
      },
      {
        name: 'criticalDates',
        label: 'Are there any critical dates or events we need to align with?',
        type: 'textarea',
        placeholder: 'E.g., Product launch on June 1st, conference demo on July 15th...'
      },
      {
        name: 'milestones',
        label: 'Are there specific phases or milestones you\'d like to establish?',
        type: 'textarea',
        placeholder: 'Describe key milestones...'
      },
      {
        name: 'mvpDefinition',
        label: 'What would constitute a Minimum Viable Product (MVP)?',
        type: 'textarea',
        placeholder: 'Describe the core features for MVP...'
      },
      {
        name: 'interimDeliverables',
        label: 'Are there any interim deliverables or checkpoints required?',
        type: 'textarea',
        placeholder: 'E.g., Design review at week 2, alpha release at week 6...'
      },
    ],
  },
  {
    id: 'resources',
    title: 'Resources & Collaboration',
    description: 'How will we work together?',
    fields: [
      {
        name: 'primaryContact',
        label: 'Who is the primary point of contact on your side?',
        type: 'text',
        placeholder: 'Name and role'
      },
      {
        name: 'keyStakeholders',
        label: 'Who are the key stakeholders and decision-makers?',
        type: 'textarea',
        placeholder: 'List names and roles...'
      },
      {
        name: 'otherTeamMembers',
        label: 'Will there be other developers/designers working on this project?',
        type: 'textarea',
        placeholder: 'Describe your internal team structure...'
      },
      {
        name: 'approvalProcess',
        label: 'What is the communication hierarchy and approval process?',
        type: 'textarea',
        placeholder: 'E.g., PM reviews first, then CTO approves...'
      },
      {
        name: 'accessRequired',
        label: 'What access will we need?',
        type: 'textarea',
        placeholder: 'E.g., GitHub repo, AWS console, design tools, APIs...'
      },
      {
        name: 'existingDocumentation',
        label: 'Are there existing documentation, code bases, or assets to reference?',
        type: 'textarea',
        placeholder: 'List what\'s available...'
      },
      {
        name: 'projectManagementTools',
        label: 'What project management tools will we use?',
        type: 'select',
        options: ['Jira', 'Trello', 'Asana', 'Monday.com', 'Linear', 'ClickUp', 'GitHub Projects', 'Other', 'Not decided yet']
      },
      {
        name: 'communicationChannels',
        label: 'What communication channels will we use?',
        type: 'checkbox',
        options: ['Slack', 'Microsoft Teams', 'Email', 'Zoom/Video calls', 'Discord', 'WhatsApp', 'Other']
      },
      {
        name: 'handoverSession',
        label: 'Will there be a handover/onboarding session?',
        type: 'radio',
        options: ['Yes, we\'ll schedule one', 'Maybe, we\'ll decide later', 'No, documentation will be provided', 'Not sure yet']
      },
      {
        name: 'domainExperts',
        label: 'Are there any domain experts or SMEs we should consult with?',
        type: 'textarea',
        placeholder: 'List experts and their areas of expertise...'
      },
    ],
  },
  {
    id: 'constraints',
    title: 'Constraints & Dependencies',
    description: 'What limitations or dependencies should we know about?',
    fields: [
      {
        name: 'techLimitations',
        label: 'Are there any technology limitations or restrictions?',
        type: 'textarea',
        placeholder: 'E.g., Must use .NET due to company policy...'
      },
      {
        name: 'browserCompatibility',
        label: 'What browser/device compatibility is required?',
        type: 'textarea',
        placeholder: 'E.g., IE11+, Chrome, Safari, iOS/Android...'
      },
      {
        name: 'legacySystems',
        label: 'Are there any legacy systems we must maintain compatibility with?',
        type: 'textarea',
        placeholder: 'Describe legacy systems...'
      },
      {
        name: 'dataPrivacy',
        label: 'What are the data privacy and storage requirements?',
        type: 'textarea',
        placeholder: 'E.g., Data must be stored in EU, encryption at rest...'
      },
      {
        name: 'budgetRange',
        label: 'What is the budget range for this project?',
        type: 'select',
        options: ['Under ₹5L', '₹5L - ₹10L', '₹10L - ₹25L', '₹25L - ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹2Cr', '₹2Cr+', 'Prefer not to say']
      },
      {
        name: 'budgetFlexibility',
        label: 'Is the budget fixed or flexible based on scope?',
        type: 'radio',
        options: ['Fixed - cannot change', 'Somewhat flexible', 'Flexible based on value', 'Not determined yet']
      },
      {
        name: 'costConstraints',
        label: 'Are there any cost constraints on specific resources?',
        type: 'textarea',
        placeholder: 'E.g., Hosting budget limited to $500/month...'
      },
      {
        name: 'thirdPartyVendors',
        label: 'Are there any third-party vendors or services involved?',
        type: 'textarea',
        placeholder: 'List vendors and their role...'
      },
      {
        name: 'teamDependencies',
        label: 'Are there dependencies on other teams or projects?',
        type: 'textarea',
        placeholder: 'Describe dependencies...'
      },
      {
        name: 'regulatoryApprovals',
        label: 'Are there any regulatory or legal approvals needed?',
        type: 'textarea',
        placeholder: 'E.g., Legal team review, security audit...'
      },
    ],
  },
  {
    id: 'quality',
    title: 'Quality & Standards',
    description: 'What are your quality expectations?',
    fields: [
      {
        name: 'acceptanceCriteria',
        label: 'What are the acceptance criteria for deliverables?',
        type: 'textarea',
        placeholder: 'Define what acceptable means...'
      },
      {
        name: 'testingMethodology',
        label: 'What testing methodology should be followed?',
        type: 'checkbox',
        options: ['Unit Testing', 'Integration Testing', 'End-to-End Testing', 'Manual QA', 'Automated Testing', 'Performance Testing', 'Security Testing', 'User Acceptance Testing']
      },
      {
        name: 'codeQualityStandards',
        label: 'What code quality standards are expected?',
        type: 'textarea',
        placeholder: 'E.g., Code reviews required, 80% test coverage, ESLint rules...'
      },
      {
        name: 'definitionOfDone',
        label: 'What is the definition of "done" for each feature?',
        type: 'textarea',
        placeholder: 'E.g., Coded, tested, reviewed, documented, deployed...'
      },
      {
        name: 'codeDocumentation',
        label: 'What level of code documentation is required?',
        type: 'select',
        options: ['Minimal - just critical parts', 'Standard - public APIs and complex logic', 'Comprehensive - all functions and modules', 'Not specified yet']
      },
      {
        name: 'apiDocumentation',
        label: 'Is API documentation needed?',
        type: 'radio',
        options: ['Yes, Swagger/OpenAPI required', 'Yes, but format is flexible', 'No, not needed', 'Not applicable']
      },
      {
        name: 'userManuals',
        label: 'Are user manuals or training materials required?',
        type: 'radio',
        options: ['Yes, comprehensive guides needed', 'Yes, basic documentation needed', 'No, not needed', 'Not sure yet']
      },
      {
        name: 'architectureDocumentation',
        label: 'Is technical architecture documentation needed?',
        type: 'radio',
        options: ['Yes, detailed architecture docs', 'Yes, high-level overview', 'No, not needed', 'Not sure yet']
      },
    ],
  },
  {
    id: 'postLaunch',
    title: 'Post-Launch Considerations',
    description: 'What happens after we go live?',
    fields: [
      {
        name: 'ongoingMaintenance',
        label: 'Will ongoing maintenance be required after project completion?',
        type: 'radio',
        options: ['Yes, ongoing retainer needed', 'Maybe, will decide later', 'No, we\'ll handle it internally', 'Not sure yet']
      },
      {
        name: 'supportModel',
        label: 'What is the expected support model?',
        type: 'textarea',
        placeholder: 'E.g., 30 days bug fixes, then monthly retainer for updates...'
      },
      {
        name: 'productionSupport',
        label: 'Who will handle production support after launch?',
        type: 'select',
        options: ['Your team (ongoing)', 'Our internal team', 'Shared responsibility', 'Third-party vendor', 'Not decided yet']
      },
      {
        name: 'futureEnhancements',
        label: 'Are there planned future phases or features?',
        type: 'textarea',
        placeholder: 'Describe future roadmap...'
      },
      {
        name: 'scalabilityPlans',
        label: 'Should the architecture be designed for specific future scalability?',
        type: 'textarea',
        placeholder: 'E.g., Should support 10x user growth within 2 years...'
      },
      {
        name: 'upcomingChanges',
        label: 'Are there any known upcoming changes that should influence current design?',
        type: 'textarea',
        placeholder: 'E.g., Planning to add mobile apps next year...'
      },
    ],
  },
  {
    id: 'riskManagement',
    title: 'Risk Management',
    description: 'Let\'s identify potential risks',
    fields: [
      {
        name: 'knownRisks',
        label: 'Are there any known technical challenges or risks?',
        type: 'textarea',
        placeholder: 'List known risks or concerns...'
      },
      {
        name: 'dependencyRisks',
        label: 'Are there any dependencies that could cause delays?',
        type: 'textarea',
        placeholder: 'E.g., Waiting on third-party API access...'
      },
      {
        name: 'contingencyPlan',
        label: 'What is the contingency plan if we encounter blockers?',
        type: 'textarea',
        placeholder: 'Describe backup plans...'
      },
      {
        name: 'successMetrics',
        label: 'How will project success be measured?',
        type: 'textarea',
        placeholder: 'E.g., User adoption, performance benchmarks, business metrics...'
      },
      {
        name: 'kpis',
        label: 'What KPIs or metrics should we track?',
        type: 'textarea',
        placeholder: 'E.g., Page load time, conversion rate, user engagement...'
      },
      {
        name: 'mustHaveVsNiceToHave',
        label: 'What are the must-have vs. nice-to-have features?',
        type: 'textarea',
        placeholder: 'Clearly separate critical from optional features...'
      },
    ],
  },
  {
    id: 'legalCompliance',
    title: 'Legal & Compliance',
    description: 'Important legal and compliance matters',
    fields: [
      {
        name: 'ipOwnership',
        label: 'Who will own the code and deliverables?',
        type: 'radio',
        options: ['Client owns everything', 'Shared ownership', 'Agency retains some rights', 'To be negotiated']
      },
      {
        name: 'licensingRestrictions',
        label: 'Are there any licensing restrictions on code or libraries?',
        type: 'textarea',
        placeholder: 'E.g., Open source only, no GPL licenses...'
      },
      {
        name: 'ndaRequirements',
        label: 'Are there any confidentiality or NDA requirements?',
        type: 'radio',
        options: ['Yes, NDA required', 'Yes, standard confidentiality', 'No, public project', 'Not sure yet']
      },
      {
        name: 'industryRegulations',
        label: 'Are there industry-specific regulations to comply with?',
        type: 'textarea',
        placeholder: 'E.g., HIPAA for healthcare, PCI-DSS for payments...'
      },
      {
        name: 'dataProtectionLaws',
        label: 'What data protection laws apply?',
        type: 'checkbox',
        options: ['GDPR (EU)', 'CCPA (California)', 'PIPEDA (Canada)', 'LGPD (Brazil)', 'Other', 'None', 'Not sure']
      },
      {
        name: 'auditRequirements',
        label: 'Are there any audit or certification requirements?',
        type: 'textarea',
        placeholder: 'E.g., SOC2 compliance, ISO 27001...'
      },
    ],
  },
  {
    id: 'additionalInfo',
    title: 'Additional Information',
    description: 'Anything else we should know?',
    fields: [
      {
        name: 'competitorReferences',
        label: 'Are there any competitor products or reference applications?',
        type: 'textarea',
        placeholder: 'Share links or names of similar products you like...'
      },
      {
        name: 'caseStudies',
        label: 'Are there any specific case studies or examples to follow?',
        type: 'textarea',
        placeholder: 'Share examples of what you\'re looking for...'
      },
      {
        name: 'successDefinition',
        label: 'What does success look like for this project?',
        type: 'textarea',
        placeholder: 'Paint a picture of the ideal outcome...'
      },
      {
        name: 'primaryConcerns',
        label: 'What are your primary concerns about this project?',
        type: 'textarea',
        placeholder: 'Share your worries or concerns...'
      },
      {
        name: 'failureFactors',
        label: 'What could cause this project to fail in your view?',
        type: 'textarea',
        placeholder: 'What should we definitely avoid?'
      },
      {
        name: 'additionalNotes',
        label: 'Is there anything else we should know before starting?',
        type: 'textarea',
        placeholder: 'Any other important information...'
      },
    ],
  },
];
