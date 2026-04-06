// lib/deviceFingerprint.ts - Device fingerprinting utility

export class DeviceFingerprint {
  static async getFingerprint(): Promise<string> {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return '';

      ctx.textBaseline = 'top';
      ctx.font = '14px "Arial"';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#f60';
      ctx.fillRect(125, 1, 62, 20);
      ctx.fillStyle = '#069';
      ctx.fillText('Browser fingerprint', 2, 15);
      ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
      ctx.fillText('Browser fingerprint', 4, 17);

      const canvasHash = canvas.toDataURL();

      const fingerprint = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        hardwareConcurrency: navigator.hardwareConcurrency,
        deviceMemory: (navigator as unknown as { deviceMemory?: number }).deviceMemory,
        maxTouchPoints: navigator.maxTouchPoints,
        vendor: navigator.vendor,
        canvasHash: canvasHash.substring(0, 50),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      return btoa(JSON.stringify(fingerprint));
    } catch (error) {
      console.error('Error generating fingerprint:', error);
      return '';
    }
  }
}
