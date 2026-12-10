/**
 * Every word shown on the site lives here, copied word for word from the client's
 * content document.
 *
 * - Text in [square brackets] is a placeholder from that document, shown as written.
 *   Replace it with the real detail (brackets included).
 * - In headings, *asterisks* only switch words to the green italic style and \n
 *   breaks the line. Neither changes the wording.
 */

export const nav = {
  links: [
    { label: 'Our Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#industry-pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: 'Start Free Trial Task',
};

/* 1. Hero Section */
export const hero = {
  title: 'Bookkeeping and Payroll for US Small Businesses, *From One Team*',
  subtitle:
    'Accurate books, on-time pay runs and clear monthly reports from a dedicated offshore team. You review and approve.',
  button: 'Start Free Trial Task',
  // Reads as one sentence; split only so the figure can be set large.
  savings: {
    before: 'Save Up to',
    figure: '50-60%',
    after: 'on Your Outsourcing Costs — Without Reducing Service Quality or Scope.',
  },
  highlights: 'Skilled Account Manager · US-hour overlap · Secure access',
};

/* Figures row, right after the banner. Each figure counts up from zero to exactly this text. */
export const stats = [
  { figure: '10+', label: 'Years Of Success' },
  { figure: '100+', label: 'Happy Clients' },
  { figure: '1,000+', label: 'Completed Projects' },
  { figure: '10+', label: 'Software Used' },
];

/* 2. Video. Add a video file path (e.g. './videos/intro.mp4') or a YouTube / Vimeo link. */
export const video = {
  src: '',
  poster: '',
};

/* 3. Problem → Solution */
export const problemSolution = {
  eyebrow: 'Problem → Solution',
  title: 'Sound Familiar?\n*Here Is How We Fix It.*',
  columns: { problem: 'Problem', solution: 'solution' },
  rows: [
    {
      problem:
        'You do the books at night or on weekends. Your evenings go to receipts and spreadsheets instead of your family or your business.',
      solution:
        'We take over the monthly work. Our team categorizes transactions and reconciles your accounts, so your evenings are yours again.',
    },
    {
      problem: 'You do not know your real profit until tax time. Decisions get made without clear numbers.',
      solution:
        'You get a profit and loss statement and balance sheet every month. You review them with your account manager and always know where you stand.',
    },
    {
      problem: 'Payroll takes hours every pay period, and you worry about errors or missed dates.',
      solution:
        'We prepare every pay run and track filing dates. You only review and approve. A check cycle before going live catches mistakes early.',
    },
    {
      problem: 'Your books are behind, and your CPA is asking for statements you do not have.',
      solution:
        'Our catch-up service reconciles past months and cleans up your accounts. You get financial statements your CPA can use.',
    },
    {
      problem: 'Your current bookkeeper is slow to reply.',
      solution:
        'You get a named account manager. One person who knows your business and replies during your US working hours.',
    },
  ],
};

/* 4. Our Services */
export const services = {
  title: 'Our *Services*',
  button: 'Start Free Trial Task',
  items: [
    {
      key: 'bookkeeping',
      title: 'Monthly Bookkeeping',
      points: [
        'Transaction categorization',
        'Bank and credit card reconciliation',
        'Profit and loss statement and balance sheet each month',
        'Monthly questions and review with your account manager',
      ],
    },
    {
      key: 'catchup',
      title: 'Catch-Up Bookkeeping',
      points: [
        'Review of past months',
        'Categorization and reconciliation',
        'Chart of accounts cleanup',
        'Financial statements for the period covered',
      ],
    },
    {
      key: 'payroll',
      title: 'Payroll Services',
      points: [
        'Pay run preparation for employees and contractors',
        'Pay stubs and payroll reports',
        'Filing date calendar',
        'Payroll tax filings, W-2 and 1099 forms: include only if you provide them]',
      ],
    },
  ],
};

/* 5. How It Works */
export const howItWorks = {
  title: 'How It *Works*',
  tabs: [
    {
      key: 'bookkeeping',
      label: 'Bookkeeping',
      steps: [
        'Free review of your current books.',
        'Agree on the scope and estimated hours.',
        'Secure access setup and onboarding.',
        'Monthly close and reports by [day of month].',
      ],
    },
    {
      key: 'catchup',
      label: 'Catch-Up',
      steps: [
        'Share read-only access or statements.',
        'Receive the scope, estimated hours and timeline.',
        'We clean up the books.',
        'Review the results together.',
      ],
    },
    {
      key: 'payroll',
      label: 'Payroll (workflow)',
      steps: [
        'Free review of your current payroll setup.',
        'Share employee details and pay schedule through a secure channel.',
        'We run a check cycle before going live.',
        'We prepare each pay run; you review and approve it.',
        'We track filing dates and send your payroll reports.',
      ],
    },
  ],
};

/* The price structure popup, in Your Industry. Your Fixed Price. and For CPA and Accounting
   Firms (src/components/PriceGate): it asks for a business email address first, and the
   price shows once it has been sent. Each section asks once a visit, on its own: an email
   for an industry does not open the firms' rate, nor the other way round. The field's messages are the estimate form's (closing.errors). */
export const priceForm = {
  tag: '50–60% Cost Savings',
  title: 'Save 50–60% on Accounting Costs. Get the Same Quality of Service.',
  text: 'Get expert accounting support at a lower cost without compromising on service quality.',
  prompt: 'Enter your business email to unlock our transparent pricing.',
  label: 'Business Email Address',
  placeholder: 'Enter your business email',
  hint: 'Your pricing details will be revealed after email submission.',
  button: 'Unlock My Pricing',
  note: 'No obligation. Explore cost-effective accounting solutions.',
};

/* 5b. Pick Your Industry: Fixed Price from $499 */
export const industryPricing = {
  title: 'Your Industry.\n*Your Fixed Price.*',
  subheadline:
    'Tap your industry to see the services we handle for it and your price structure, starting at $499. No hourly guesswork.',
  button: 'See Your Price Structure',
  // The popup's price, once the email has been sent: "Fixed Price from $499. No hourly guesswork."
  price: '$499',
  priceLabel: 'Fixed Price from',
  priceSummary: 'No hourly guesswork.',
  industries: [
    {
      key: 'manufacturing',
      name: 'Manufacturing',
      services: [
        'Vendor and supplier bill processing',
        'Inventory purchases and cost of goods tracking',
        'Customer invoicing and receivables follow-up',
        'Cost reports by product line or job',
        'Bank and credit card reconciliation',
        'Monthly profit and loss statement and balance sheet',
        'Payroll for plant and office staff, with filing dates tracked',
      ],
    },
    {
      key: 'healthcare',
      name: 'Healthcare',
      services: [
        'Patient payment and insurance payout reconciliation',
        'Supplier and equipment bill processing',
        'Payroll for clinical and front-desk staff, including shift-based pay runs',
        'Monthly profit and loss by location or provider',
        'Bank and credit card reconciliation',
        'Clean financial statements your CPA can use',
      ],
    },
    {
      key: 'retail-ecommerce',
      name: 'Retail and E-commerce',
      services: [
        'Reconciliation of sales channel and payment platform payouts to your bank',
        'Fees, refunds and chargebacks categorized correctly',
        'Inventory purchases and cost of goods tracking',
        'Monthly profit and loss with a margin view',
        'Bank and credit card reconciliation',
        'Payroll for store and warehouse staff',
      ],
    },
    {
      key: 'construction',
      name: 'Construction',
      services: [
        'Job-wise cost tracking',
        'Subcontractor and supplier bill processing',
        'Progress billing and receivables follow-up',
        'Crew payroll, pay stubs and payroll reports',
        'Bank and credit card reconciliation',
        'Monthly profit and loss by job',
      ],
    },
    {
      key: 'real-estate',
      name: 'Real Estate',
      services: [
        'Rent and deposit tracking per property',
        'Income and expense reports per property',
        'Vendor and maintenance bill processing',
        'Bank and credit card reconciliation',
        'Monthly profit and loss statement and balance sheet',
        'Payroll for property staff',
      ],
    },
    {
      key: 'agencies',
      name: 'Agencies',
      services: [
        'Client billing and retainer tracking',
        'Contractor and freelancer payments',
        'Profit view per client or project',
        'Expense categorization and reconciliation',
        'Monthly profit and loss statement and balance sheet',
        'Payroll for your core team',
      ],
    },
    {
      key: 'transport-logistics',
      name: 'Transport and Logistics',
      services: [
        'Fuel, maintenance and vehicle expense tracking',
        'Driver pay and payroll',
        'Income tracking per route or per load',
        'Carrier and vendor bill processing, receivables follow-up',
        'Bank and credit card reconciliation',
        'Monthly profit and loss statement and balance sheet',
      ],
    },
  ],
};

/* 5c. For CPA and Accounting Firms, word for word from the content document. The result
   card's headline reads "Your partner plan: {Need} for {Client accounts} clients": {Need} is
   the chosen answer to "What do you need help with?" and {Client accounts} the number typed
   in the Client accounts box (it starts at `accounts.start`). */
export const cpaFirms = {
  eyebrow: 'For CPA and Accounting Firms',
  title: 'Extra Hands for Your Clients’ *Books and Payroll*',
  // The document's line ends "$12 per hour." (result.price and result.unit): that is added
  // once the visitor has opened the rate with their email, and left out until then.
  subheadline:
    'A dedicated offshore team that works under your review. Your standards, your client relationship.',
  needQuestion: 'What do you need help with?',
  needs: [
    { key: 'bookkeeping', label: 'Monthly bookkeeping for clients' },
    { key: 'catchup', label: 'Catch-up and cleanup before tax season' },
    { key: 'payroll', label: 'Payroll preparation' },
    { key: 'mix', label: 'A mix of these' },
  ],
  accounts: { label: 'Client accounts', start: 10, min: 1, max: 999 },
  result: {
    label: 'Your partner plan:',
    plan: '{Need} for {Client accounts} clients',
    // Reads as "$12 per hour. Same careful standard on every hour."
    price: '$12',
    unit: 'per hour.',
    priceText: 'Same careful standard on every hour.',
    // The rate shows once the visitor has sent their email in the price structure popup
    // (priceForm); until then this button opens it. The popup's price is headed priceTitle.
    priceButton: 'See Your Price Structure',
    priceTitle: 'CPA and Accounting Firms',
    line: 'Estimate after a free review. You approve all work before it reaches your client.',
    // The first opens the estimate form with the plan filled in; the second calls the US
    // office (the number in the footer).
    buttons: {
      estimate: 'Get My Partner Estimate',
      talk: 'Talk to My Account Manager',
    },
  },
  services: {
    title: 'What we do for firms',
    items: [
      'Monthly bookkeeping and reconciliations for your clients',
      'Catch-up and cleanup so files are ready for tax work',
      'Payroll preparation, with you reviewing and approving',
      'Financial statements ready for your review',
    ],
  },
  steps: {
    title: 'How it works',
    items: [
      'Tell us your client load and the work you want to hand over.',
      'Free review of one client file.',
      'Agree on the scope and estimated hours.',
      'Secure access setup and onboarding with a named account manager.',
      'We deliver monthly; you review before anything goes to your client.',
    ],
  },
};

/* 7. Why Work With Us */
export const why = {
  title: 'Why Work *With Us*',
  items: [
    'A Skilled Account Manager.',
    'Overlap with your US working hours from [EST, CST, MST, PST]',
    'We work in your software: QuickBooks, Xero, Sage, Wave, Zoho Books, and other U.S.-based accounting platforms',
    'We are based in the southern part of India, Coimbatore City.',
  ],
  // The site's existing call to action, repeated beside the reasons
  button: 'Start Free Trial Task',
};

/* 8. Data Security */
export const security = {
  title: 'Data *Security*',
  text: 'Your records stay protected.',
};

/* 9. FAQ. An answer is either a string or a list of blocks (text, or a list of names). An
   answer that gives a price that is shown only after an email has `locked`: the answer to
   show until then, and which section's price it waits for (src/lib/priceUnlock.js). */
export const faq = {
  title: 'FAQ',
  items: [
    {
      q: 'Do I need to change software?',
      a: 'Usually not. We work in accounting software (QuickBooks Online, QuickBooks Desktop, Xero, Wave Accounting, Zoho Books, Odoo) and payroll platforms (Gusto, ADP, Paychex, Xero Payroll, Zoho Payroll, Odoo Payroll), and we adapt to the tools you already use. If your software is not on our list, just give us a quick walkthrough at the start. Once we understand your setup, we take it from there.',
    },
    {
      q: 'Is the $499 price really fixed?',
      a: 'Yes. Pick your industry, and your price is confirmed in writing after the free review. It does not change by the hour.',
    },
    {
      q: 'Is the $499 price available to CPA and accounting firms?',
      a: 'No. Firms have their own partner rate of $12 per hour, with an estimate after a free review.',
      // Until the visitor has opened the firms' rate (For CPA and Accounting Firms, with their
      // email), the answer leaves the rate out
      locked: {
        section: 'cpa',
        a: 'No. Firms have their own partner rate, shown in For CPA and Accounting Firms, with an estimate after a free review.',
      },
    },
    {
      q: 'What is the free trial task?',
      a: 'We do one real task for you first, so you see our work before you decide.',
    },
    { q: 'Can you switch our payroll mid-year?', a: 'Yes, after we review your year-to-date records.' },
    { q: 'Who approves payroll?', a: 'You do, before every run.' },
    { q: 'How long does catch-up take?', a: 'It depends on volume. We give a timeline with your estimate.' },
    {
      q: 'Where is your team?',
      a: 'We are based in the southern part of India and overlap with US hours from [EST, CST, MST, PST].',
    },
  ],
};

/* 10. Closing Section + Form */
export const closing = {
  title: 'Get Your Evenings Back and *Your Books Current*',
  // The form's fields, choices and messages match the main website's contact form
  // (milta-web ContactForm.jsx). Every field is required except Last name.
  fields: {
    firstName: 'First name',
    lastName: 'Last name',
    companyName: 'Company name',
    contactNumber: 'Contact number',
    email: 'Email address',
    howDidYouFind: 'How did you find us?',
    serviceInterest: 'Service of interest',
    requirement: 'Your requirement',
  },
  choose: 'Choose one',
  foundOptions: ['Google', 'Media', 'Email', 'Referral'],
  serviceOptions: [
    'Bookkeeping Services',
    'Payroll Management',
    'Tax Planning & Preparation',
    'CPA Services',
    'Controller Services',
    'Virtual Assistant',
    'Data Entry Services',
    'Digital Marketing',
  ],
  errors: {
    firstName: 'First name is required',
    companyName: 'Company name is required',
    contactNumber: 'Contact number is required',
    contactNumberInvalid: 'Enter a valid contact number (10-15 digits)',
    email: 'Email is required',
    emailInvalid: 'Enter a valid email address',
    howDidYouFind: 'Please let us know how you found us',
    serviceInterest: 'Please select a service',
    requirement: 'Please share your requirement',
  },
  // Shown under the form when sending fails
  failed: 'Something went wrong. Please try again or email us directly.',
  button: 'Start Free Trial Task',
  // The business overview video: a file path or a YouTube / Vimeo link.
  video: {
    src: '',
    poster: '',
  },
};

/* 11. Footer: the same details as the main website's footer (miltafs.com) */
export const footer = {
  about:
    'Milta Accounting Services is a trusted outsourced accounting and financial service for small businesses across 50 states in the USA.',
  offices: [
    {
      label: 'India:',
      address: ['Sri Sai Tower, 3rd floor, Peelamedu,', 'Coimbatore, TN 641004, India'],
      phone: '+91-96001 03723',
      tel: '+919600103723',
    },
    {
      label: 'USA:',
      address: ['1065 SW 8th St #1676,', 'Miami, FL 33130, United States'],
      phone: '+1 (813) 303-0213',
      tel: '+18133030213',
    },
  ],
  email: 'info@miltafs.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/milta-accounding-services-pvt-ltd/' },
    { label: 'Facebook', href: 'https://www.facebook.com/miltaaccountingservices/' },
    { label: 'Instagram', href: 'https://www.instagram.com/milta_accountings/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@milta-accounting-service' },
  ],
};

/* Legal pages: Terms of Service and Privacy Policy, opened from the footer links.
   Each has its own address (the hash) so it can be linked to directly. The text is the
   main website's, word for word. A section may have paragraphs (text), a bulleted list
   (list) and/or titled points (items). */
export const legal = {
  terms: {
    hash: '#terms-of-service',
    title: 'Terms of Service',
    intro: [
      'These Terms of Service outline the rules and guidelines for using Miltafs’ accounting and financial services. Please read them carefully before proceeding.',
    ],
    sections: [
      {
        heading: '1. Introduction',
        text: [
          'Welcome to Miltafs! These Terms and Conditions ("Terms") govern your use of our accounting services and website. By engaging with Miltafs, you agree to be bound by these Terms. Milta Accounting Service can help your business grow — we are a top outsourcing solution for your accounting needs in Coimbatore. Our services include tax planning & preparation, CPA service, Virtual Assistance, data entry, and more. Let\'s look at an overview of our outsourced accounting services.',
        ],
      },
      {
        heading: '2. Services Provided',
        text: [
          'Miltafs offers a range of accounting services to U.S.-based clients, including tax preparation, financial reporting, and bookkeeping. All services are provided remotely from our office in India.',
        ],
      },
      {
        heading: '3. Client Responsibilities',
        text: [
          'Clients agree to provide accurate and complete financial information in a timely manner. You are responsible for ensuring that all data you submit complies with U.S. tax laws and regulations.',
        ],
      },
      {
        heading: '4. Payment Terms',
        text: [
          'Our services are billed monthly unless otherwise agreed upon. Payments must be made in U.S. dollars through accepted payment methods. Late payments may incur additional fees.',
        ],
      },
      {
        heading: '5. Disclaimer of Warranties',
        text: [
          'Miltafs provides services on an "as-is" basis. We make no warranties, expressed or implied, regarding the accuracy, timeliness, or completeness of the services provided.',
        ],
      },
      {
        heading: '6. Limitation of Liability',
        text: [
          'Miltafs will not be liable for any direct, indirect, or consequential damages caused by errors, omissions, or delays in the services provided.',
        ],
      },
      {
        heading: '7. Governing Law and Dispute Resolution',
        text: [
          'These Terms will be governed and construed in conformity with United States laws. Any disagreements shall be addressed through arbitration or in a U.S. court with sufficient authority.',
        ],
      },
      {
        heading: '8. Intellectual Property',
        text: [
          'All content, trademarks, and other intellectual property on the Miltafs website are the sole property of Miltafs and cannot be used without written permission.',
        ],
      },
      {
        heading: '9. Termination',
        text: [
          'Either party may terminate the services with thirty days\' notice. Any unpaid payments will become immediately due upon termination.',
        ],
      },
      {
        heading: '10. Amendments',
        text: [
          'Miltafs reserves the right to amend these Terms at any time. Updates will be communicated via email or posted as a notice on our website.',
        ],
      },
    ],
    closing: [
      'Let Miltafs be your reliable partner in attaining your financial objectives. Whether you’re searching for experienced bookkeeping, accounting, or financial counsel, we’re here to help.',
      'Contact us today for a free consultation and take the first step toward financial success!',
    ],
  },
  privacy: {
    hash: '#privacy-policy',
    title: 'Privacy Policy',
    lead: 'Your Trusted Partner in Financial Success',
    intro: [
      "Milta Accounting Service is more than just an accounting firm; we're your financial compass, guiding you towards a future where your business thrives. Based in India, we specialize in providing comprehensive accounting services to US clients, ensuring your financial operations run smoothly and efficiently.",
      'Milta Accounting Service can help your business grow — we are a top Outsourcing Solution for your accounting needs in Coimbatore. Our services include tax planning & preparation, CPA service, virtual assistance, data entry, and more. Let’s look at an overview of our outsource accounting services.',
    ],
    sections: [
      {
        heading: 'Why Choose Miltafs?',
        items: [
          {
            title: 'US Expertise',
            text: 'Our team is well-versed in US accounting standards, regulations, and tax laws, ensuring compliance and minimizing risks.',
          },
          {
            title: 'Personalized Service',
            text: 'We build strong client relationships and tailor our services to your unique business needs.',
          },
          {
            title: 'Efficiency and Accuracy',
            text: 'We use advanced tools to streamline processes, reduce errors, and deliver timely, accurate reports.',
          },
          {
            title: 'Cost-Effective Solutions',
            text: 'Our offshore model offers significant cost savings without compromising quality.',
          },
          {
            title: 'Data Security and Privacy',
            text: 'We prioritize your financial data protection with robust encryption and security protocols.',
          },
        ],
      },
      {
        heading: 'Our Services',
        list: [
          'Bookkeeping',
          'Tax Planning & Preparations',
          'Payroll Processing',
          'CPA Service',
          'Virtual Assistance',
          'Digital Marketing',
          'Data Entry',
          'Controller Service',
        ],
      },
      {
        heading: '2. Information We Collect',
        list: [
          'Full names, email addresses, and contact details',
          'Financial data, including tax documents and bank information',
          'Information about business transactions',
          'IP addresses and website usage data',
        ],
      },
      {
        heading: '3. How We Use Your Information',
        list: [
          'Provide accounting and financial services',
          'Comply with U.S. tax laws and regulations',
          'Communicate with you about your account and services',
          'Improve and optimize our website and services',
        ],
      },
      {
        heading: '4. Data Sharing',
        list: [
          'When required by law (e.g., IRS or U.S. government authorities)',
          'With trusted service providers (e.g., cloud storage or accounting software) to fulfill our services',
        ],
      },
      {
        heading: '5. Data Storage & Retention',
        text: [
          'Personal data is securely stored on servers in India or the United States. We retain data as long as necessary to provide services and comply with legal obligations.',
        ],
      },
      {
        heading: '6. Security',
        text: [
          'Miltafs implements strong encryption and access controls to protect your data against unauthorized access or disclosure.',
        ],
      },
      {
        heading: '7. Your Rights',
        text: [
          'You may request access, correction, or deletion of your personal data at any time. Contact us at info@miltafs.com to exercise these rights.',
        ],
      },
      {
        heading: '8. Cookies',
        text: [
          'Our website uses cookies to enhance your experience. You may disable cookies in your browser settings, but this may affect functionality.',
        ],
      },
      {
        heading: '9. Changes to this Privacy Policy',
        text: [
          'Miltafs reserves the right to update this privacy statement. Major changes will be communicated via email or website notice.',
        ],
      },
    ],
    closing: ['Let Miltafs help you achieve your financial goals. Contact us today for a free consultation.'],
  },
};

/* Thank-You Page: shown at #thank-you once the estimate form is sent */
export const thankYou = {
  title: 'Thank you, we have your request.',
  text: 'Our team will be in touch with you shortly to discuss your requirements.',
};
