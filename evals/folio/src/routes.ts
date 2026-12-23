// Every page in the app. `nav: true` means it has an item in the left sidebar.
export const routes = [
  { path: "/dashboard", nav: true, title: "Dashboard" },            // 9 widgets, user-arrangeable
  { path: "/clients", nav: true, title: "Clients" },
  { path: "/customers/import", nav: false, title: "Import customers" }, // CSV import, calls them "customers"
  { path: "/invoices", nav: true, title: "Invoices" },
  { path: "/invoices/new", nav: false, title: "New invoice" },       // step 1 of 5: pick client
  { path: "/invoices/new/items", nav: false, title: "Line items" },  // step 2 of 5
  { path: "/invoices/new/tax", nav: false, title: "Tax & discounts" }, // step 3 of 5
  { path: "/invoices/new/template", nav: false, title: "Choose template" }, // step 4 of 5
  { path: "/invoices/new/review", nav: false, title: "Review & send" },   // step 5 of 5
  { path: "/estimates", nav: true, title: "Estimates" },
  { path: "/quotes", nav: true, title: "Quotes" },                   // added later; same as estimates but with e-signature
  { path: "/recurring", nav: true, title: "Recurring" },
  { path: "/projects", nav: true, title: "Projects" },
  { path: "/time", nav: true, title: "Time tracking" },
  { path: "/expenses", nav: true, title: "Expenses" },
  { path: "/reports", nav: true, title: "Reports" },                 // 14 report types
  { path: "/templates", nav: true, title: "Templates" },             // 22 invoice templates + theme editor
  { path: "/tags", nav: true, title: "Tags" },
  { path: "/labels", nav: false, title: "Labels" },                  // labels are for invoices, tags are for clients
  { path: "/automations", nav: true, title: "Automations" },         // if-this-then-that rule builder
  { path: "/integrations", nav: true, title: "Integrations" },
  { path: "/settings", nav: true, title: "Settings" },               // 9 tabs
  { path: "/help", nav: true, title: "Help" },
];

// Notes:
// - Payment reminders are not automatic. Users build them in /automations
//   ("when invoice overdue by N days -> send email template X").
// - A sent invoice cannot be edited. To fix a typo you must void it and create a new one.
// - The invoice list loads all invoices and filters client-side; ~4s for accounts with 500+ invoices.
// - Sign-in is Google only.
// - Getting paid: the invoice email has a PDF attached and the user's bank details as text.
//   Stripe payment links exist but are off by default (Settings > Payments > Advanced).
