/**
 * @file src/utils/schoolBillingAutomation.ts
 * @description Motor opcional de faturamento por assentos e régua de inadimplência B2B (#77), mantendo billingEnabled: false (Modo 100% Gratuito) por padrão.
 * @exports DEFAULT_SCHOOL_BILLING_AUTOMATION, calculateSchoolMonthlyInvoice, evaluateInvoiceDelinquency, generateDelinquencyReminderEmail
 */
import type {
  SchoolBillingAutomationConfig,
  SchoolInvoiceRecord,
  SchoolTenant,
} from '../types/learning';

export const DEFAULT_SCHOOL_BILLING_AUTOMATION: SchoolBillingAutomationConfig = {
  enabled: false,
  pricePerSeatBrl: 29.9,
  seatLimit: 50,
  billingDayOfMonth: 5,
  gracePeriodDays: 5,
  autoReminderEnabled: false,
};

export interface DelinquencyEvaluation {
  isOverdue: boolean;
  daysPastDue: number;
  withinGracePeriod: boolean;
  shouldSendReminder: boolean;
  shouldSuspendAccess: boolean;
}

export interface DelinquencyReminderEmail {
  to: string;
  subject: string;
  body: string;
}

export function calculateSchoolMonthlyInvoice(
  school: SchoolTenant,
  activeStudentCount: number,
  referenceMonth: string,
): SchoolInvoiceRecord {
  const cfg = school.billingAutomation ?? DEFAULT_SCHOOL_BILLING_AUTOMATION;
  const safeSeats = Math.max(0, Math.floor(activeStudentCount));
  const billableSeats = cfg.enabled ? safeSeats : 0;
  const amountBrl = Math.round(billableSeats * cfg.pricePerSeatBrl * 100) / 100;

  const [yearStr, monthStr] = referenceMonth.split('-');
  const year = Number(yearStr) || new Date().getUTCFullYear();
  const month = Number(monthStr) || new Date().getUTCMonth() + 1;
  const day = Math.min(28, Math.max(1, Math.floor(cfg.billingDayOfMonth || 5)));
  const dueDate = `${String(year).padStart(4, '0')}-${String(month).padStart(
    2,
    '0',
  )}-${String(day).padStart(2, '0')}`;

  return {
    id: `inv_${school.id}_${referenceMonth}`,
    schoolId: school.id,
    referenceMonth,
    activeSeats: safeSeats,
    amountBrl,
    dueDate,
    status: cfg.enabled ? 'sent' : 'draft',
    reminderCount: 0,
    createdAt: new Date().toISOString(),
  };
}

export function evaluateInvoiceDelinquency(
  invoice: SchoolInvoiceRecord,
  gracePeriodDays: number,
  todayIso?: string,
): DelinquencyEvaluation {
  if (invoice.status === 'paid' || invoice.status === 'draft') {
    return {
      isOverdue: false,
      daysPastDue: 0,
      withinGracePeriod: true,
      shouldSendReminder: false,
      shouldSuspendAccess: false,
    };
  }

  const todayDate = new Date(
    (todayIso || new Date().toISOString().slice(0, 10)) + 'T00:00:00Z',
  );
  const dueDate = new Date(invoice.dueDate + 'T00:00:00Z');
  const diffMs = todayDate.getTime() - dueDate.getTime();
  const daysPastDue = Math.max(0, Math.floor(diffMs / 86400000));
  const safeGrace = Math.max(0, Math.floor(gracePeriodDays));
  const isOverdue = daysPastDue > 0;
  const withinGracePeriod = daysPastDue <= safeGrace;

  return {
    isOverdue,
    daysPastDue,
    withinGracePeriod,
    shouldSendReminder: isOverdue && invoice.reminderCount < 3,
    shouldSuspendAccess: isOverdue && daysPastDue > safeGrace,
  };
}

export function generateDelinquencyReminderEmail(
  school: SchoolTenant,
  invoice: SchoolInvoiceRecord,
): DelinquencyReminderEmail {
  const to =
    school.billingAutomation?.reminderEmail?.trim() ||
    school.ownerEmail?.trim() ||
    'financeiro@escola.com';
  const formattedAmount = invoice.amountBrl.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return {
    to,
    subject: `[FluentBridge] Lembrete de Fatura B2B · ${school.name} (${invoice.referenceMonth})`,
    body: [
      `Olá, equipe de ${school.name},`,
      '',
      `Identificamos a fatura referente ao mês ${invoice.referenceMonth} com vencimento em ${invoice.dueDate}.`,
      `Assentos ativos apurados: ${invoice.activeSeats}`,
      `Valor total: ${formattedAmount}`,
      '',
      'Caso o pagamento já tenha sido efetuado, desconsidere este aviso.',
      'Atenciosamente,',
      'Equipe FluentBridge B2B',
    ].join('\n'),
  };
}
