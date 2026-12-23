export interface Client { id: string; name: string; email: string; tags: Tag[]; customFields: CustomFieldValue[] }
export interface Tag { id: string; name: string; color: string }            // clients only
export interface Label { id: string; name: string; color: string }          // invoices only
export interface CustomField { id: string; entity: "client" | "invoice" | "project"; type: FieldType; name: string }
export type FieldType = "text" | "number" | "date" | "select" | "multiselect" | "url" | "checkbox" | "formula";
export interface CustomFieldValue { fieldId: string; value: unknown }

export interface Invoice {
  id: string; clientId: string; number: string;
  status: "draft" | "sent" | "viewed" | "partial" | "paid" | "overdue" | "void" | "disputed" | "archived";
  items: LineItem[]; labels: Label[]; templateId: string; projectId?: string;
  dueDate: string; currency: string; taxMode: "inclusive" | "exclusive" | "none";
}
export interface LineItem { description: string; qty: number; unitPrice: number; taxRateId?: string }
export interface Estimate { id: string; clientId: string; items: LineItem[]; status: "draft" | "sent" | "accepted" | "declined" }
export interface Quote extends Estimate { signatureRequired: boolean; signedAt?: string }
export interface RecurringInvoice { id: string; clientId: string; cadence: "weekly" | "monthly" | "quarterly" | "yearly"; items: LineItem[] }
export interface Project { id: string; clientId: string; name: string; budget?: number }
export interface TimeEntry { id: string; projectId: string; minutes: number; note: string; billable: boolean }
export interface Expense { id: string; projectId?: string; amount: number; category: string; receiptUrl?: string }
export interface Automation { id: string; trigger: string; conditions: unknown[]; actions: unknown[] }
