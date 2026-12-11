export const serviceTopics: Record<string, string[]> = {
  'prime-utility-bills': ['Electricity', 'Water', 'Gas', 'Mobile recharge', 'Credit card dues'],
  'prime-education-fees': ['Admission', 'Tuition', 'Transport', 'Uniform fees'],
  'prime-travel': ['Flight booking', 'Bus tickets', 'Hotel booking', 'Travel packages'],
  'prime-loans': ['Business loans', 'Personal loans', 'Gold loans'],
  'prime-insurance': ['Life insurance', 'Health insurance', 'Travel insurance', 'General insurance'],
  'prime-wealth': ['Equity', 'Derivatives', 'Mutual funds', 'Exchange-traded funds', 'Systematic investment plans', 'Tax-saving investments', 'Commodities'],
  'prime-fastag': ['New FASTag', 'FASTag recharge', 'Toll payments'],
  'prime-municipal-tax': ['Local tax bills', 'Municipal payments'],
  'business-dmt': ['Domestic remittances', 'Assisted money transfers'],
  'business-micro-atm': ['Cash withdrawal', 'Balance enquiry'],
  'business-aeps': ['Cash withdrawal', 'Cash deposit', 'Balance enquiry', 'Aadhaar banking', 'Mini statement'],
  'business-travel': ['Flight booking', 'Bus tickets', 'Hotel booking', 'Travel packages'],
  'business-insurance': ['Life insurance', 'Health insurance', 'Travel insurance', 'General insurance'],
  'business-utility-bills': ['Bharat Bill Payment System (BBPS)', 'Mobile recharge', 'Utility bills'],
  'business-credit-card': ['Credit card dues', 'Payment reference'],
  'business-pan': ['PAN application', 'PAN updates'],
}

export const siteDirectories = {
  company: {
    title: 'Company',
    entries: [
      ['about', 'About us'], ['team', 'Our team'], ['awards', 'Awards'],
      ['news', 'News and media'], ['careers', 'Careers'],
    ],
  },
  investors: {
    title: 'Investor relations',
    entries: [
      ['board', 'Board of directors'], ['management', 'Key and senior management'], ['committees', 'Committees'],
      ['promoters', 'Promoters’ message'], ['shareholding', 'Shareholding information'],
      ['financial-results', 'Financial results'], ['corporate-policies', 'Corporate policies'],
      ['annual-reports', 'Annual reports'], ['ipo', 'IPO'], ['grievances', 'Investor grievances'],
      ['group-company', 'Group company'], ['subsidiaries', 'Subsidiaries'], ['corporate-information', 'Corporate information'],
      ['rta', 'Registrar and transfer agent'], ['material-creditors', 'Material creditors'],
      ['material-contracts', 'Material contracts'], ['material-documents', 'Material documents'],
    ],
  },
  governance: {
    title: 'Corporate governance',
    entries: [
      ['annual-meetings', 'Annual general meetings'], ['extraordinary-meetings', 'Extraordinary general meetings'],
      ['charter', 'Charter documents'], ['materiality', 'Materiality contacts'],
    ],
  },
  policies: {
    title: 'Policies',
    entries: [['privacy', 'Privacy policy'], ['refunds', 'Refund policy'], ['terms', 'Terms and conditions'], ['disclaimer', 'Disclaimer']],
  },
}

export type NavigationItem = {
  label: string
  children?: NavigationItem[]
}

const items = (...labels: string[]): NavigationItem[] => labels.map((label) => ({ label }))
const menu = (label: string, children: NavigationItem[]): NavigationItem => ({ label, children })

const travel = menu('Travel Services', items('Flight Booking', 'Bus Ticket', 'Hotel Booking', 'Travel Package'))
const loans = menu('Loans', items('Business Loan', 'Personal Loan', 'Gold Loan'))
const insurance = menu('Insurance Services', items('Life Insurance', 'Health Insurance', 'Travel Insurance', 'General Insurance'))

export const navigationItems: NavigationItem[] = [
  { label: 'Home' },
  menu('Prime Customer', [
    ...items('Utility Bill Payments', 'Education Fee Payment'),
    travel,
    loans,
    insurance,
    menu('Wealth Services', items('Equity', 'Derivatives', 'Mutual Funds', 'Exchange Traded Funds (ETFs)', 'Systematic Investment Plans (SIP)', 'Tax Saving', 'Commodities')),
    ...items('FASTag', 'Municipal Tax'),
  ]),
  menu('Businesses', [
    { label: 'Domestic Money Transfer (DMT)' },
    menu('Micro ATM (mATM)', items('Cash Withdrawal', 'Balance Enquiry')),
    menu('Aadhaar Enabled Payment System (AePS)', items('Cash Deposits', 'Balance Enquiry', 'Aadhaar Banking', 'Mini Statement')),
    travel,
    insurance,
    menu('Utility Bill Payments', items('Bharat Bill Payment System (BBPS)', 'Recharge')),
    ...items('Credit Card Bill Payment', 'PAN Card Services'),
  ]),
  { label: 'Travel Package' },
  loans,
  menu('Company', items('About Us', 'Our Team', 'Awards', 'News & Media')),
  menu('Investor Relations', [
    menu('Management', items('Details of Board', 'KMP & SMP', 'Committees')),
    ...items('Promoters Message', 'Shareholding Information', 'Financial Results', 'Corporate Policies', 'Annual Report', 'IPO', 'Investor Grievances', 'Group Company', 'Subsidiary Company', 'Corporate Information', 'Details of RTA'),
    menu('Others', items('Material Creditors', 'Material Contracts', 'Material Documents')),
  ]),
  menu('Corporate Governance', [
    menu('General Meeting', items('Annual General Meeting', 'Extraordinary General Meeting')),
    ...items('Charter Documents', 'Contact Details of KMP Responsible for Determining Materiality'),
  ]),
  ...items('Blog', 'Contact Us'),
]

export function topicId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
}






