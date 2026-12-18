export interface BlogSection {
  heading?: string
  body: string
}

export interface BlogArticle {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  isoDate: string
  image?: string
  sections: BlogSection[]
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'how-to-get-cto-in-assam',
    title: 'How to Get a Consent to Operate (CTO) in Assam: A Step-by-Step Guide',
    excerpt:
      'A complete walkthrough of the Assam Pollution Control Board CTO application process — eligibility, documents, and timelines.',
    category: 'Compliance',
    date: 'March 12, 2025',
    isoDate: '2025-03-12',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80',
    sections: [
      {
        body: 'A Consent to Operate (CTO) is mandatory for most industrial and commercial establishments that discharge pollutants — air, water, or solid waste. In Assam, the Assam Pollution Control Board (APCB) under the Water (Prevention & Control of Pollution) Act 1974 and Air (Prevention & Control of Pollution) Act 1981 grants this consent. Operating without a valid CTO is a criminal offence and can result in closure orders, fines, and NGT action.',
      },
      {
        heading: 'Who Needs a CTO?',
        body: 'Any establishment classified as a Red, Orange, or Green category industry under the CPCB categories list. This includes manufacturing units, hospitals (for biomedical waste), hotels, construction material plants, food processing units, and many service-sector establishments with captive generators or effluent discharge.',
      },
      {
        heading: 'Documents Required',
        body: 'For a new CTO application you will typically need: site plan and layout drawings, process flow chart, details of raw materials and finished products, pollution control equipment details (ETP, STP, scrubbers), water consumption and effluent generation data, consent from local body (municipality/gram panchayat), and proof of land ownership or lease.',
      },
      {
        heading: 'Step-by-Step Application Process',
        body: 'Step 1: Register on the APCB e-consent portal (https://apcb.assam.gov.in). Step 2: Fill Form I (for Water Act) and Form-I (for Air Act) online. Step 3: Upload all supporting documents in PDF format. Step 4: Pay the prescribed fee online (varies by category and capacity). Step 5: Submit the application and note your application reference number. Step 6: An APCB inspector will visit your facility for site inspection. Step 7: If satisfactory, consent order is issued — typically within 60–90 days for Green/Orange, longer for Red category.',
      },
      {
        heading: 'CTO Renewal',
        body: 'CTO must be renewed before expiry — typically annually or every 5 years depending on category. Late renewal attracts a penalty surcharge of 10–50% of the consent fee. Applications must be submitted at least 90 days before expiry. Operating on an expired CTO is treated the same as operating without one.',
      },
      {
        heading: 'How GreenMind Can Help',
        body: 'Our team prepares complete CTO application packages — from process flow charts and ETP design documentation to inspector liaison and follow-up. We have successfully obtained CTOs for Red, Orange, and Green category units across Assam. Contact us to review your eligibility and get started.',
      },
    ],
  },
  {
    slug: 'brsr-reporting-requirements-2025',
    title: 'BRSR Reporting Requirements 2025: What Every Listed Company Needs to Know',
    excerpt:
      "SEBI's Business Responsibility and Sustainability Report is now mandatory for top-1000 listed companies. Here's what you must disclose and how to prepare.",
    category: 'Reporting',
    date: 'February 3, 2025',
    isoDate: '2025-02-03',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=900&q=80',
    sections: [
      {
        body: "The Business Responsibility and Sustainability Report (BRSR) was mandated by SEBI (Securities and Exchange Board of India) from FY 2022-23 for the top 1,000 listed companies by market capitalisation. From FY 2023-24 onwards, BRSR Core — a subset of high-priority, independently assured disclosures — is mandatory. The BRSR represents India's transition from voluntary CSR reporting to a structured, disclosure-based ESG accountability framework.",
      },
      {
        heading: 'What Must Be Disclosed in BRSR?',
        body: 'BRSR disclosures span three sections: Section A (General Disclosures — company details, operations, employees, value chain); Section B (Management & Process Disclosures — policies, targets, governance); and Section C (Principle-wise Performance Disclosures — the nine NGRBC principles covering environment, employee welfare, stakeholder engagement, governance, and more). Key metrics include GHG emissions (Scope 1 & 2), energy consumption, water intensity, waste generated, and gender pay equity data.',
      },
      {
        heading: 'BRSR Core and Third-Party Assurance',
        body: "From FY 2023-24, SEBI introduced BRSR Core — a set of Key Performance Indicators (KPIs) within BRSR that require 'reasonable assurance' from an independent third party (NABET-accredited verifier or Chartered Accountant). These include GHG emission intensity, water intensity per rupee of turnover, and waste management practices. Companies should start identifying their assurance provider 6 months before filing.",
      },
      {
        heading: 'Common Pitfalls in BRSR Preparation',
        body: '1. Scope 3 emissions confusion: BRSR asks for Scope 1 and 2 only in core metrics, but Scope 3 is increasingly expected in narrative sections. 2. Inconsistent baselines: Using different years for different metrics makes trend analysis impossible. 3. Value chain data gaps: Section A requires disclosures on value chain partners — many companies underestimate the data collection burden. 4. Late start: BRSR data collection requires system changes; starting 3 months before the filing deadline is too late.',
      },
      {
        heading: 'How to Prepare for Your Next BRSR Filing',
        body: "Start with a gap assessment against all BRSR Core indicators. Set up data collection systems for energy, water, and waste metrics at facility level. Identify Scope 1 and 2 emission sources and calculate baseline. Engage an assurance provider early. Review board-level ESG governance policies. GreenMind's BRSR advisory team can support you through all stages — from gap assessment to assured report submission.",
      },
    ],
  },
  {
    slug: 'waste-management-rules-india',
    title: 'A Practical Guide to Waste Management Rules in India',
    excerpt:
      'India has distinct regulatory frameworks for solid, hazardous, biomedical, e-waste, and plastic waste. This guide explains what applies to your business.',
    category: 'Compliance',
    date: 'January 20, 2025',
    isoDate: '2025-01-20',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900&q=80',
    sections: [
      {
        body: "India's waste management regulatory framework is complex, with separate rules for each waste stream under the Environment Protection Act 1986. Non-compliance — even unintentional — carries criminal liability under Section 15 of the EPA. This guide covers the five key rules every business should understand.",
      },
      {
        heading: 'Solid Waste Management Rules 2016',
        body: 'Applicable to all urban local bodies and bulk waste generators (hotels, airports, industries generating >100 kg/day). Key obligations: segregation at source (wet, dry, hazardous), contracting with authorised recyclers, maintaining waste registers. Bulk generators must have a Site-Specific Waste Management Plan.',
      },
      {
        heading: 'Hazardous & Other Wastes (Management & Transboundary Movement) Rules 2016',
        body: 'Applicable to any facility generating, storing, transporting, or disposing of scheduled hazardous wastes. Requires authorisation from the State Pollution Control Board, proper labelling, storage in designated areas, manifest system for transportation, and disposal only at authorised facilities. Annual returns must be filed.',
      },
      {
        heading: 'Biomedical Waste Management Rules 2016',
        body: 'Applicable to all healthcare facilities (hospitals, clinics, labs, blood banks, animal houses). Wastes are classified in 8 categories (yellow, red, white, blue bags). Facilities must hold a BMW Authorisation from the State PCB, display colour-coded bins, maintain treatment records, and file annual reports. Common-Biomedical-Waste-Treatment-Facility (CBWTF) contracts are mandatory for small facilities.',
      },
      {
        heading: 'E-Waste (Management) Rules 2022',
        body: "Applicable to manufacturers, producers, refurbishers, and dealers of electronic equipment. India's EPR (Extended Producer Responsibility) framework requires producers to register on the CPCB portal, set annual collection targets, and report collection to CPCB. Corporate buyers disposing of bulk IT equipment must also ensure disposal through authorised e-waste recyclers.",
      },
      {
        heading: 'Plastic Waste Management Rules 2016 (Amended 2021)',
        body: 'From July 1, 2022, India banned manufacture and use of specified single-use plastics (SUPs). Businesses must identify whether any of their packaging or products fall under the banned list, register under EPR if they are plastic importers/producers/brand owners, and set collection targets. Non-compliance carries fines up to ₹1 lakh and criminal prosecution.',
      },
    ],
  },
  {
    slug: 'eia-notification-2006-guide',
    title: 'EIA Notification 2006 Explained: Categories, Timelines & What Triggers Clearance',
    excerpt:
      'A plain-language breakdown of the MoEF&CC EIA Notification 2006 — which projects need clearance, at what level, and how long it takes.',
    category: 'Guide',
    date: 'December 10, 2024',
    isoDate: '2024-12-10',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
    sections: [
      {
        body: "The Environmental Impact Assessment (EIA) Notification, S.O. 1533(E), issued by India's Ministry of Environment, Forest and Climate Change (MoEF&CC) on September 14, 2006 is the primary legal instrument governing when and how environmental clearance must be obtained before a project commences. It has been amended over 50 times since 2006 — keeping track of current obligations requires specialist knowledge.",
      },
      {
        heading: 'Category A vs Category B Projects',
        body: 'Category A projects (appraised by the Expert Appraisal Committee at the central MoEF&CC level) are larger in scale, with potential for interstate or major environmental impact. These include thermal power plants above 25 MW, industrial estates above 500 ha, and mining projects above 50 ha. Category B projects (appraised by the State Expert Appraisal Committee, SEAC, at the SEIAA level) are smaller scale. Category B1 requires full EIA; Category B2 may be screened out.',
      },
      {
        heading: 'Projects Requiring Clearance (Schedule)',
        body: "The EIA Notification's Schedule lists 39 project/activity categories across sectors including: mining (coal, minerals, sand), thermal, nuclear, river valley, industrial estates, ports & harbours, airports, defence, highways, pipelines, townships, SEZs, tourism, and more. Whether a specific project triggers clearance depends on its size, capacity, and location (ecologically sensitive zones attract lower thresholds).",
      },
      {
        heading: 'The General Condition (GC)',
        body: 'The General Condition states that irrespective of Category, any project within 10 km of a Protected Area, international boundary, ecologically sensitive area, or inter-state boundary must be treated as Category A. This catches many projects that developers assume are Category B.',
      },
      {
        heading: 'Timelines to Expect',
        body: 'Category B2 screening: 60 days from submission. Category B1 EIA (SEAC): 4–9 months from TOR grant to EC, if no public hearing complications. Category A EIA (EAC/MoEF&CC): 12–24 months. Delays are common when baseline data is inadequate, public hearings are contested, or the appraisal committee requests additional studies. A well-prepared submission by an experienced consultant consistently achieves the lower end of these ranges.',
      },
    ],
  },
  {
    slug: 'environmental-audit-checklist',
    title: 'Environmental Audit Checklist: 10 Things an Inspector Will Look For',
    excerpt:
      'Prepare for a Pollution Control Board inspection with this practical checklist of the 10 documents and systems every audited facility must have ready.',
    category: 'Guide',
    date: 'November 28, 2024',
    isoDate: '2024-11-28',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80',
    sections: [
      {
        body: 'Pollution Control Board inspections can be announced or unannounced. Failing an inspection can result in show-cause notices, consent suspension, or closure orders. The best defence is systematic compliance — not scrambling before an inspection. Here are the 10 things an inspector will check first.',
      },
      {
        heading: '1. Valid Consent to Operate (CTO)',
        body: "The first thing an inspector asks for. It must be current (not expired), displayed prominently, and match the facility's current processes and capacity. If you have expanded capacity beyond what is consented, you need an amended consent.",
      },
      {
        heading: '2. Effluent Treatment Plant (ETP) Operation Logs',
        body: 'Regular ETP operation and maintenance logs, including inlet and outlet parameters, chemical dosing records, and NABL-accredited lab analysis reports for effluent quality. Inspectors typically check the last 12 months.',
      },
      {
        heading: '3. Hazardous Waste Storage and Manifest Records',
        body: 'If you generate scheduled hazardous wastes, you need a designated, labelled storage area, up-to-date stock registers, and complete transport manifests for all disposal events. Gaps in the manifest chain are a serious red flag.',
      },
      {
        heading: '4. Air Emission Monitoring Reports',
        body: 'Stack emission monitoring from all process stacks and DG sets, conducted at the frequency specified in your consent (typically quarterly). Reports must be from NABL-accredited labs.',
      },
      {
        heading: '5–10: Additional Items',
        body: '5. Ambient air and noise monitoring data at facility boundary. 6. Annual Environmental Statement (Form V) filed with the PCB. 7. Worker training records on waste handling and emergency response. 8. Biomedical waste authorisation (if healthcare-related). 9. Tree plantation/compensatory afforestation records (if EC conditioned). 10. Environment Officer appointment letter (mandatory for Red category units).',
      },
      {
        heading: 'How to Stay Inspection-Ready',
        body: 'The most effective approach is a biannual internal audit using the same checklist an inspector would use, followed by immediate corrective action on any gaps. GreenMind offers a Compliance Readiness Retainer service that keeps your facility permanently inspection-ready — contact us to learn more.',
      },
    ],
  },
  {
    slug: 'carbon-footprinting-for-msmes',
    title: 'Carbon Footprinting for MSMEs: A Practical Starting Point',
    excerpt:
      "You don't need a large sustainability team to start measuring your carbon footprint. A practical, jargon-free guide for Indian MSMEs.",
    category: 'Guide',
    date: 'October 15, 2024',
    isoDate: '2024-10-15',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&q=80',
    sections: [
      {
        body: "Carbon footprinting — measuring the greenhouse gases your organisation emits — has shifted from a large-company concern to a supply chain requirement for businesses of all sizes. Enterprise clients, export markets (particularly EU under CBAM), and lenders are now requesting GHG data from their MSME suppliers. Here's how to start without being overwhelmed.",
      },
      {
        heading: 'Scope 1, 2, and 3: What They Mean',
        body: 'Scope 1: Direct emissions from sources you own or control — fuel combustion in furnaces, boilers, vehicles, generators. Scope 2: Indirect emissions from purchased electricity. This is the largest and easiest-to-measure scope for most MSMEs. Scope 3: All other indirect emissions in your value chain — purchased materials, business travel, employee commuting, waste disposal, and use of your products. Scope 3 is complex and optional for most MSMEs initially.',
      },
      {
        heading: 'Data You Need to Collect',
        body: "For Scope 1: Monthly diesel/LPG/furnace oil/coal consumption records (from purchase invoices). For Scope 2: Monthly electricity bills (units consumed, not just amount paid). Emission factors: use the latest IPCC factors for fuels, and the CEA grid emission factor for your state (available from the Central Electricity Authority's annual report). This alone gives you a credible Scope 1+2 footprint.",
      },
      {
        heading: 'Calculating Your Footprint',
        body: 'tCO₂e = Activity Data × Emission Factor. Example: 1,000 litres of diesel × 2.68 kgCO₂e/litre = 2.68 tCO₂e. For electricity: 50,000 kWh × 0.82 kgCO₂/kWh (Northeast India grid factor) = 41 tCO₂e. Sum all sources for your total annual footprint. Express as absolute (total tCO₂e/year) and intensity (tCO₂e per ₹ lakh turnover or per unit of product).',
      },
      {
        heading: 'What to Do with Your Footprint Number',
        body: 'Set a baseline year. Identify your largest emission sources (typically electricity or process fuel). Set a reduction target (even 5% year-on-year is credible). Report it in your ESG or sustainability disclosure. For supply chain requirements, issue a self-declaration or get third-party verification from a NABET-accredited agency. GreenMind offers a Carbon Footprinting service for MSMEs that delivers a complete, verifiable GHG inventory within 3–4 weeks.',
      },
    ],
  },
  {
    slug: 'net-zero-strategy-guide',
    title: 'How to Create a Credible Net-Zero Strategy',
    excerpt:
      'Understand what makes an environmental plan trustworthy — and how to avoid greenwashing pitfalls that undermine stakeholder confidence.',
    category: 'Strategy',
    date: 'May 11, 2024',
    isoDate: '2024-05-11',
    sections: [
      {
        body: 'A credible net-zero strategy is one that can withstand scrutiny from regulators, investors, lenders, and the public. The difference between a credible strategy and greenwashing often comes down to three things: scope, timeline, and measurability.',
      },
      {
        heading: 'Define Your Scope Clearly',
        body: 'Net-zero commitments must cover all material emission sources. For most Indian businesses, this means at minimum Scope 1 (direct emissions from owned/controlled sources) and Scope 2 (purchased energy). Increasingly, large corporates and listed companies must also include Scope 3 (value chain emissions). Leaving out Scope 3 while calling a plan "net-zero" is a common greenwashing risk.',
      },
      {
        heading: 'Set Science-Based Targets',
        body: 'A Science Based Target (SBT) is one that aligns with what climate science says is necessary to limit warming to 1.5°C. The Science Based Targets initiative (SBTi) provides a validated framework. Indian companies across sectors — manufacturing, IT, real estate — have set SBTs. Setting an SBT signals to international buyers and investors that your commitment is not self-assessed.',
      },
      {
        heading: 'Avoid Common Greenwashing Pitfalls',
        body: 'Vague claims ("we are committed to sustainability") without data are the first red flag. Over-reliance on carbon offsets before reducing actual emissions is the second. Offsets should be the last resort, not the strategy. Third: claiming net-zero without independent verification. Any serious commitment should be third-party verified by a NABET-accredited agency or equivalent.',
      },
      {
        heading: 'Build a Measurable Roadmap',
        body: 'Break the long-term target into annual milestones. Identify which emission sources you will reduce, by how much, and by when. Assign ownership within the organisation. Report progress annually — even if you miss a target, transparent reporting builds more trust than silence. GreenMind can support you through strategy development, GHG inventory, and target setting.',
      },
    ],
  },
  {
    slug: 'environmental-compliance-checklist-2025',
    title: 'Your 2025 Environmental Compliance Checklist',
    excerpt:
      'A practical, step-by-step checklist to ensure your business meets all statutory environmental obligations before year-end.',
    category: 'Reporting',
    date: 'May 4, 2024',
    isoDate: '2024-05-04',
    sections: [
      {
        body: "Environmental compliance in India is governed by a layered framework of central and state laws. Missing a renewal, a return, or an inspection can result in closure orders, NGT notices, or criminal liability. Use this checklist to audit your facility's compliance status before year-end.",
      },
      {
        heading: 'Consent / Authorisation Renewals',
        body: 'Verify that your Consent to Establish (CTE) and Consent to Operate (CTO) under the Water Act and Air Act are valid and not expiring within the next 90 days. Check your Hazardous Waste Authorisation (if applicable). Confirm your Biomedical Waste Authorisation is current (if you are a healthcare facility). Check EPR registration status under applicable rules (plastic, e-waste).',
      },
      {
        heading: 'Annual Returns & Reports',
        body: 'File your Annual Environmental Statement (Form V) with the State PCB before September 30. Submit your Hazardous Waste Annual Return (Form 4) by June 30. For BRSR filers: confirm your data collection systems are active for the current financial year. For factories: check Factory Act returns and environmental obligations under the Schedule.',
      },
      {
        heading: 'Monitoring & Records',
        body: 'Confirm that stack emission monitoring and ambient air quality monitoring are up to date per your consent conditions. Check ETP/STP effluent quality monitoring records — are all parameters within consent limits? Verify that your environment officer has filed the required monthly/quarterly reports to the PCB portal.',
      },
      {
        heading: 'Waste Management',
        body: 'Verify that all hazardous waste is stored in labelled, bunded storage with valid manifest records. Confirm your authorised disposal agency contracts are current. Check that solid waste is being segregated and disposed of through authorised channels. Update your Waste Management Plan if operations have changed.',
      },
      {
        heading: 'How GreenMind Can Help',
        body: 'Our compliance audit service covers all statutory obligations applicable to your facility — across pollution control, waste management, environmental clearances, and reporting requirements. We deliver a written compliance gap report with prioritised actions and timelines. Contact us to schedule a compliance review.',
      },
    ],
  },
  {
    slug: 'esg-disclosure-vs-green-hype',
    title: 'ESG Disclosure vs. Green Hype: Why the Difference Matters',
    excerpt:
      'Understand the difference between genuine ESG disclosure and performative sustainability communications — and why it matters to investors.',
    category: 'Communication',
    date: 'March 16, 2024',
    isoDate: '2024-03-16',
    sections: [
      {
        body: "The volume of sustainability claims in corporate communications has grown faster than the substance behind them. 'Green hype' — or greenwashing — is not always deliberate. It often results from organisations reporting what they are doing rather than what it achieves, using narrative instead of data, and making comparisons without a clear baseline.",
      },
      {
        heading: 'What Makes Disclosure Genuine',
        body: 'Genuine ESG disclosure is: quantified (tonnes of CO₂, kilolitres of water, percentage of waste recycled — not "we reduced our footprint"), comparable (same metric, same boundary, same methodology year on year), verified (third-party assured by a NABET-accredited or equivalent body), and complete (covering all material issues, including those where performance is poor).',
      },
      {
        heading: 'The Green Hype Spectrum',
        body: 'Greenwashing exists on a spectrum. At the benign end: vague aspirational language with no data ("we are a sustainable company"). In the middle: cherry-picked metrics that exclude the largest emission sources. At the harmful end: fabricated certifications, false claims about products, or misleading comparisons (e.g., comparing absolute emissions to a competitor of a different size).',
      },
      {
        heading: 'Why Investors and Lenders Are Getting Stricter',
        body: "SEBI's BRSR framework and global standards like ISSB and TCFD are designed to make ESG disclosure as rigorous as financial disclosure. A company that cannot produce verified, quantified ESG data is increasingly seen as a governance risk — not just an environmental one. ESG data quality is now a factor in credit ratings, lending terms, and supply chain qualification.",
      },
      {
        heading: 'How to Move from Narrative to Disclosure',
        body: "Start with a materiality assessment — identify the ESG issues most relevant to your sector and stakeholders. Set up data collection systems for those issues. Report against a recognised framework (GRI, BRSR, ISSB). Commission third-party assurance before making public claims. GreenMind's ESG disclosure advisory service helps organisations build the data infrastructure and reporting process needed for credible disclosure.",
      },
    ],
  },
  {
    slug: 'understanding-environmental-impact-assessments',
    title: 'Understanding Environmental Impact Assessments: A Complete Guide',
    excerpt:
      "EIA is both a regulatory requirement and a strategic tool. Here's everything you need to know before your project begins.",
    category: 'Guide',
    date: 'January 15, 2024',
    isoDate: '2024-01-15',
    sections: [
      {
        body: 'Environmental Impact Assessment (EIA) is a systematic process that evaluates the potential environmental effects of a proposed project before it is approved or carried out. In India, EIA is mandated by the Ministry of Environment, Forest and Climate Change (MoEF&CC) for various categories of projects under the EIA Notification 2006.',
      },
      {
        heading: 'When is EIA Required?',
        body: 'EIA is required for projects listed under the EIA Notification 2006 and its subsequent amendments. This includes industrial facilities, mining projects, infrastructure development, townships, thermal power plants, and more. The category (A or B) and associated requirements vary based on project size, location, and potential environmental impact.',
      },
      {
        heading: 'The EIA Process — Step by Step',
        body: 'The process typically involves: Screening (determining whether EIA is required and at what level), Scoping (identifying key environmental issues), Baseline Data Collection (documenting existing conditions), Impact Prediction (modelling potential effects), Mitigation Measures (strategies to reduce adverse impacts), Public Consultation (engaging stakeholders and affected communities), and the Environmental Management Plan (an ongoing monitoring and compliance framework).',
      },
      {
        heading: 'Key Areas a Comprehensive EIA Must Cover',
        body: 'A thorough EIA addresses air quality and emissions, water resources and quality, soil and land use change, biodiversity and ecosystem impacts, socio-economic effects on local communities, noise and vibration, and a risk and hazard analysis appropriate to the project type.',
      },
      {
        heading: 'Best Practices for a Successful EIA',
        body: 'Engage stakeholders early — before formal public consultation. Use qualified environmental professionals with credentials recognised by regulatory bodies. Collect accurate, site-specific baseline data rather than relying on secondary sources. Develop realistic, enforceable mitigation measures. Plan for adaptive management and post-approval monitoring from the outset.',
      },
      {
        heading: 'Why EIA Is More Than a Compliance Exercise',
        body: 'A well-conducted EIA is an opportunity to identify environmental and social risks before they become project delays or liabilities. Organisations that treat EIA as a strategic tool — rather than a box-ticking exercise — consistently achieve faster clearances, lower project costs, and stronger community relationships.',
      },
    ],
  },
  {
    slug: 'esg-reporting-trends-2024',
    title: 'ESG Reporting Trends for 2024: What Businesses Need to Know',
    excerpt:
      "ESG reporting has shifted from voluntary practice to regulatory mandate. Here's how the landscape is evolving in India and what your business needs to do.",
    category: 'Trends',
    date: 'January 10, 2024',
    isoDate: '2024-01-10',
    sections: [
      {
        body: 'Environmental, Social, and Governance (ESG) reporting has moved from a voluntary practice to a business imperative. As we move through 2024, several key trends are reshaping the ESG landscape for Indian businesses — both listed companies and those in their supply chains.',
      },
      {
        heading: 'Regulatory Developments in India',
        body: "SEBI's Business Responsibility and Sustainability Report (BRSR) requirements continue to evolve. Key developments include an extended scope requiring listed companies to report on their value chain partners, enhanced climate-related financial disclosures aligned with TCFD, and standardised metrics that allow for easier year-on-year comparison and investor benchmarking.",
      },
      {
        heading: 'Global Standards Convergence',
        body: 'The convergence of global ESG frameworks is accelerating. ISSB standards are gaining adoption across major economies. TCFD recommendations are becoming mandatory in several jurisdictions. GRI standards have been updated for better alignment with financial reporting norms. Indian companies with international investors or supply chain exposure are increasingly expected to comply with more than just BRSR.',
      },
      {
        heading: 'Technology Is Transforming ESG Reporting',
        body: 'AI-powered data collection is reducing the manual burden of ESG data gathering. Blockchain is being used for supply chain transparency and emissions tracking. Real-time monitoring capabilities are enabling quarterly or even monthly ESG dashboards — moving beyond the traditional annual report cycle. Third-party data verification and assurance is growing rapidly as investors demand greater confidence in reported numbers.',
      },
      {
        heading: 'Five Trends to Watch Closely',
        body: 'Climate Disclosures: Enhanced, quantified climate risk disclosures aligned with TCFD are becoming standard. Scope 3 Emissions: Value chain emissions are increasingly in scope for large companies. Social Metrics: Diversity, equity, and inclusion data is moving from narrative to numerical. Assurance: Third-party verification of ESG data is shifting from optional to expected. Integration: ESG performance is being embedded into financial reporting and board-level KPIs.',
      },
      {
        heading: 'How to Prepare',
        body: 'Assess your current data collection capabilities against BRSR requirements. Identify gaps in Scope 1, 2, and 3 emissions measurement. Engage your supply chain partners early on data sharing. Consider voluntary adoption of ISSB or GRI standards to future-proof your reporting. Seek professional guidance on materiality assessments — determining which ESG issues are most relevant to your stakeholders and business model.',
      },
    ],
  },
  {
    slug: 'carbon-footprinting-101',
    title: 'Carbon Footprinting 101: From Scope 1 to Science-Based Targets',
    excerpt:
      'Learn the fundamentals of carbon accounting — from Scope 1, 2, and 3 emissions to setting science-based reduction targets.',
    category: 'Guide',
    date: 'December 20, 2023',
    isoDate: '2023-12-20',
    sections: [
      {
        body: 'Carbon footprinting is the process of measuring the total greenhouse gases (GHGs) an organisation generates — expressed in tonnes of CO₂ equivalent (tCO₂e). It is the foundation of any credible climate strategy, ESG disclosure, or net-zero commitment.',
      },
      {
        heading: 'Understanding the Three Scopes',
        body: 'Scope 1: Direct emissions from sources owned or controlled by the organisation — fuel combustion in boilers, furnaces, vehicles; process emissions; fugitive emissions (refrigerants, methane leaks). Scope 2: Indirect emissions from purchased electricity, heat, steam, or cooling. Scope 3: All other indirect emissions in the value chain — from raw material extraction, transportation, employee commuting, product use and end-of-life, to capital goods.',
      },
      {
        heading: 'GHG Protocol: The Global Standard',
        body: 'The GHG Protocol Corporate Accounting and Reporting Standard is the most widely used framework for carbon accounting worldwide. It defines scope boundaries, emission factor sources, and calculation methodologies. BRSR, GRI, and ISSB standards all reference GHG Protocol. For Indian facilities, use the Central Electricity Authority (CEA) grid emission factor for Scope 2 calculations.',
      },
      {
        heading: 'Setting Science-Based Reduction Targets',
        body: 'Once you have a baseline footprint, set reduction targets aligned with climate science. The SBTi Near-Term criteria require a 42% absolute reduction in Scope 1 and 2 emissions by 2030 from a 2020 baseline, and a 25% reduction in Scope 3. Long-term net-zero targets must cover all scopes and include a residual emissions offset plan for the fraction that cannot be eliminated.',
      },
      {
        heading: 'Getting Started',
        body: 'Step 1: Define your organisational boundary (operational control or equity share approach). Step 2: Identify all emission sources across Scope 1, 2, and relevant Scope 3 categories. Step 3: Collect activity data (fuel consumption, electricity bills, travel records). Step 4: Apply emission factors (IPCC, CEA, DEFRA). Step 5: Sum and report in tCO₂e. GreenMind delivers complete GHG inventories for organisations of any size, verified against GHG Protocol.',
      },
    ],
  },
]

export const blogArticleBySlug: Record<string, BlogArticle> = Object.fromEntries(
  blogArticles.map((article) => [article.slug, article]),
)
