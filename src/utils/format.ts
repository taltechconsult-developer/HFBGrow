export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount).replace('NGN', '₦');
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(d);
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString: string): string {
  try {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return dateString;
  }
}

interface WhatsAppLinkParams {
  phoneNumber?: string;
  vendorName?: string;
  productName?: string;
  productPrice?: number;
  quantity?: number;
  customerName?: string;
  orderNumber?: string;
  customMessage?: string;
}

export function generateWhatsAppLink(params: WhatsAppLinkParams): string {
  const defaultPhone = '+2348003876448';
  // Strip non-digits except +
  let rawPhone = params.phoneNumber || defaultPhone;
  rawPhone = rawPhone.replace(/[^\d]/g, '');

  let text = '';
  if (params.customMessage) {
    text = params.customMessage;
  } else if (params.orderNumber) {
    text = `Hello ${params.vendorName || 'FurniHub Concierge'}, I am reaching out regarding Order *#${params.orderNumber}*. Customer: ${params.customerName || 'Customer'}. Could you provide an update on shipping?`;
  } else if (params.productName) {
    const priceText = params.productPrice ? ` (${formatNaira(params.productPrice)})` : '';
    const qtyText = params.quantity ? ` - Qty: ${params.quantity}` : '';
    text = `Hello ${params.vendorName || 'FurniHub'}, I am interested in ordering: *${params.productName}*${priceText}${qtyText}. Is this available for delivery? Customer: ${params.customerName || 'Customer'}`;
  } else {
    text = `Hello FurniHub Concierge, I would like to make an inquiry about your furniture collections.`;
  }

  return `https://wa.me/${rawPhone}?text=${encodeURIComponent(text)}`;
}
