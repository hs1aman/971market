// src/utils/phoneValidator.ts
export class PhoneValidator {
  static validate(phone: string): boolean {
    const pattern = /^\+971\d{9}$/;
    return pattern.test(phone);
  }

  static normalize(phone: string): string {
    // Remove spaces and dashes
    const cleaned = phone.replace(/[\s\-]/g, '');

    // If starts with 0, replace with +971
    if (cleaned.startsWith('0')) {
      return '+971' + cleaned.substring(1);
    }

    // If starts with 971, add +
    if (cleaned.startsWith('971') && !cleaned.startsWith('+971')) {
      return '+' + cleaned;
    }

    return cleaned;
  }

  static getWhatsAppUrl(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    return `https://wa.me/${cleaned}`;
  }

  static getCallUrl(phone: string): string {
    return `tel:${phone}`;
  }
}
