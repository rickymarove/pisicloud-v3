export interface NavLink {
  label: string;
  id: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface IconText {
  icon: string;
  title: string;
  text: string;
}

export interface LocationItem extends IconText {
  image: string;
  alt: string;
}

export const CONTACT_EMAIL = 'hello@inforsys.co.id';
export const COMPANY_NAME = 'PT Inforsys Indonesia';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', id: 'about' },
  { label: 'Infrastructure', id: 'infrastructure' },
  { label: 'Access Control', id: 'access' },
  { label: 'HR Modules', id: 'modules' },
];

export const HERO_STATS: HeroStat[] = [
  { value: 'Dedicated', label: 'Customer Infrastructure' },
  { value: 'Integrated', label: 'Employee Lifecycle' },
  { value: 'Flexible', label: 'Location-Based Access' },
];

export const DIFFERENCES: IconText[] = [
  {
    icon: 'hdd-network',
    title: 'Dedicated Resources',
    text: 'Each customer has a separate application and database environment, independent from other organizations.',
  },
  {
    icon: 'shield-lock',
    title: 'Data Isolation',
    text: "Your company's information is maintained in its own dedicated environment and is not mixed with other customers' data.",
  },
  {
    icon: 'person-lock',
    title: 'Exclusive Access',
    text: "Dedicated system access and configurable permissions based on your company's organizational requirements.",
  },
  {
    icon: 'sliders',
    title: 'Flexible Customization',
    text: 'Adapt the system to your HR policies, workflows, organizational structure, and business processes.',
  },
];

export const ARCHITECTURE: IconText[] = [
  {
    icon: 'cloud-check',
    title: 'Dedicated Application',
    text: 'An independent application environment for each customer, with its own system configuration and operational resources.',
  },
  {
    icon: 'database-lock',
    title: 'Dedicated Database',
    text: 'Separate customer databases help maintain information isolation and support customer-specific database management.',
  },
  {
    icon: 'gear-wide-connected',
    title: 'Independent Configuration',
    text: 'System settings, HR workflows, business rules, and access configurations can be tailored to individual customer requirements.',
  },
];

export const CUSTOM_MODULES: IconText[] = [
  {
    icon: 'ui-checks-grid',
    title: 'Custom Forms & Fields',
    text: 'Additional employee data, forms and records that match your organization.',
  },
  {
    icon: 'calculator',
    title: 'Company-Specific Rules',
    text: 'Special payroll, allowance, overtime or attendance calculations based on company policy.',
  },
  {
    icon: 'diagram-2',
    title: 'Tailored Workflows',
    text: 'Approval flows and HR procedures designed around your internal structure.',
  },
  {
    icon: 'file-earmark-bar-graph',
    title: 'Custom Reports',
    text: 'Report formats and dashboards prepared for management and regulatory needs.',
  },
  {
    icon: 'plug',
    title: 'System Integration',
    text: 'Connect PISICloud with your existing ERP, accounting, fingerprint or other internal systems.',
  },
  {
    icon: 'boxes',
    title: 'Industry-Specific Modules',
    text: 'New modules for needs unique to your industry, such as factory shifts or field teams.',
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    alt: 'Head office',
    icon: 'building',
    title: 'Head Office',
    text: 'Provide HR administrators and management with access to centralized employee information, payroll, and organizational management.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80',
    alt: 'Factory facility',
    icon: 'buildings',
    title: 'Factory',
    text: 'Allow authorized factory personnel to access attendance, employee information, shift schedules, and operational HR functions.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
    alt: 'Branch office',
    icon: 'geo-alt',
    title: 'Branches & Other Locations',
    text: 'Extend controlled system access to additional branches and designated operational facilities according to company policies.',
  },
];

export const LIFECYCLE: IconText[] = [
  { icon: 'person-plus', title: 'Recruitment', text: 'Candidate management and hiring' },
  { icon: 'person-check', title: 'Onboarding', text: 'New employee registration' },
  { icon: 'people', title: 'HR Management', text: 'Employee and organization data' },
  { icon: 'calendar-check', title: 'Attendance', text: 'Attendance, shifts and leave' },
  { icon: 'wallet2', title: 'Payroll', text: 'Salary, deductions and benefits' },
  { icon: 'box-arrow-right', title: 'Offboarding', text: 'Employee exit management' },
];

export const HR_MODULES: IconText[] = [
  {
    icon: 'person-vcard',
    title: 'Employee Management',
    text: 'Employee profiles, departments, designations, employment status and organizational structures.',
  },
  {
    icon: 'calendar2-week',
    title: 'Attendance Management',
    text: 'Attendance records, fingerprint integration, shifts, group schedules and working hours.',
  },
  {
    icon: 'cash-stack',
    title: 'Payroll Management',
    text: 'Salary calculations, allowances, deductions, overtime, tax regulations and payroll processing.',
  },
  {
    icon: 'calendar-heart',
    title: 'Leave Management',
    text: 'Leave applications, balances, approvals and leave policies.',
  },
  {
    icon: 'graph-up-arrow',
    title: 'Performance Management',
    text: 'Support employee performance evaluation and workforce development processes.',
  },
  {
    icon: 'file-earmark-text',
    title: 'Employee Documents',
    text: 'Maintain employee records, employment documents and important HR information.',
  },
  {
    icon: 'diagram-3',
    title: 'Workflow & Approval',
    text: 'Organize HR requests and approval processes according to company procedures.',
  },
  {
    icon: 'bar-chart-line',
    title: 'Reports & Analytics',
    text: 'Access workforce reports and operational information to support management decisions.',
  },
];

export const BENEFITS: IconText[] = [
  {
    icon: 'cloud-arrow-up',
    title: 'Cloud Benefits',
    text: 'Cloud-hosted infrastructure without managing all hardware locally.',
  },
  {
    icon: 'shield-check',
    title: 'Data Separation',
    text: 'Independent customer application and database environments.',
  },
  {
    icon: 'geo-alt',
    title: 'Access Control',
    text: 'Configure access according to approved locations and network policies.',
  },
  {
    icon: 'gear',
    title: 'Flexibility',
    text: 'Customer-specific HR configuration and business processes.',
  },
];
