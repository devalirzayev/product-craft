// 9 tabs, 47 settings. Abbreviated: one line per setting, grouped by tab.
export const settings = {
  general: ["companyName", "logo", "address", "taxId", "defaultCurrency", "dateFormat", "numberFormat", "weekStart", "language"],
  invoices: ["numberPrefix", "numberPadding", "nextNumber", "defaultDueDays", "defaultNotes", "defaultFooter",
             "showQtyColumn", "showUnitColumn", "showTaxColumn", "roundingMode", "allowPartialPayments", "lateFeeMode"],
  taxes: ["taxRates[]", "defaultTaxMode", "compoundTax", "showTaxSummary"],
  payments: ["bankDetailsText", "stripeEnabled (default false)", "stripePassFeesToClient", "paypalEmail", "acceptedMethods[]"],
  emails: ["fromName", "replyTo", "invoiceEmailTemplate", "reminderEmailTemplate", "receiptEmailTemplate", "attachPdf", "bccMe"],
  appearance: ["theme (light|dark|system)", "accentColor", "density (comfortable|compact)", "sidebarItems[] (reorder/hide)", "dashboardWidgets[]"],
  notifications: ["emailOnViewed", "emailOnPaid", "emailOnOverdue", "weeklyDigest", "browserPush"],
  automations: ["enableAutomations", "maxRunsPerDay"],
  advanced: ["customFields[]", "apiKeys[]", "webhooks[]", "dataExport"],
};
