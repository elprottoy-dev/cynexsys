import { products as coreProducts } from "./site";

export const products: {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  sections: string[];
  workspaceUrl?: string;
}[] = [
  {
    slug: "cynexsys-erp",
    name: "Cynexsys ERP",
    tag: "Multi-tenant ERP SaaS",
    summary: "Manage finance, inventory, sales, purchasing, and people from one workspace for your organization.",
    workspaceUrl: "https://cynexsys-erp.khaledmdprottoy.chatgpt.site/login",
    sections: [
      "Organization workspaces with tenant-specific records and module access.",
      "HR, payroll, and attendance alongside projects and operational reporting.",
      "Inventory, purchasing, CRM, and point of sale for day-to-day operations.",
      "Finance and accounts with multi-currency support and CSV import and export.",
    ],
  },
  ...coreProducts,
];
