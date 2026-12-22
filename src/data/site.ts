export const SITE = {
  name: 'H&R Dry Fruits',
  tagline: 'Fresh & Pure · Best Quality',
  defaultTitle: 'Buy Premium Dry Fruits Online in Pakistan | H&R Dry Fruits',
  defaultDescription:
    'Buy premium chalghoza, almonds, walnuts, cashews, pure honey and more in Pakistan. Order fresh dry fruits by WhatsApp or phone for home delivery.',
  ogDefaultImage: '/images/mixed-nuts.webp',
  ogDefaultImageAlt: 'Wooden bowl of mixed nuts and dry fruits from H&R Dry Fruits',
  locale: 'en_PK',
  lang: 'en-PK',
  phone: '+923152183246',
  phoneLabel: '0315-2183246',
  secondaryPhone: '+923112937484',
  secondaryPhoneLabel: '0311-2937484',
  whatsappNumber: '923152183246',
  locationName: 'Garden, Karachi, Pakistan',
  address: {
    streetAddress: 'Garden',
    addressLocality: 'Karachi',
    addressRegion: 'Sindh',
    addressCountry: 'PK',
  },
} as const

export const NAV_LINKS = [
  { label: 'Products', href: '/#products' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
] as const

export const TRUST_ITEMS = [
  { icon: 'truck', title: 'Home Delivery', copy: 'Delivered to your door' },
  { icon: 'shield', title: '100% Pure & Fresh', copy: 'Quality in every pack' },
  { icon: 'leaf', title: 'Natural & Healthy', copy: 'Simple, natural goodness' },
  { icon: 'whatsapp', title: 'WhatsApp Support', copy: 'Easy ordering and help' },
] as const

export const REASONS = [
  { icon: 'leaf', title: 'Pure & Fresh', copy: 'We select dry fruits for freshness and taste.' },
  {
    icon: 'tag',
    title: 'Fair Prices',
    copy: 'Clear pack sizes and prices so you know what you’re paying.',
  },
  {
    icon: 'box',
    title: 'Carefully Packed',
    copy: 'Each order is packed with care for the trip to your door.',
  },
  {
    icon: 'truck',
    title: 'Home Delivery',
    copy: 'Place your order by phone or WhatsApp and we’ll confirm delivery.',
  },
] as const

export const FAQS = [
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery time depends on your location. Share your address on WhatsApp or by phone so we can confirm an estimate before you order.',
  },
  {
    question: 'How fresh are the dry fruits?',
    answer:
      'We check our dry fruits for freshness and pack them carefully. Ask us if you’d like to know more about the current batch.',
  },
  {
    question: 'What payment options are available?',
    answer:
      'Please ask us on WhatsApp or by phone. We’ll confirm the payment options for your order before you place it.',
  },
  {
    question: 'Is there a minimum order?',
    answer:
      'Ask us when you order so we can confirm any minimum for your delivery area. The available pack sizes are shown in the price list.',
  },
  {
    question: 'How do I place an order?',
    answer:
      'Choose a product and pack size, then tap “Order on WhatsApp” to open a message with your selection. You can also call 0315-2183246 to order.',
  },
] as const

export function formatPrice(value: number): string {
  return `Rs. ${value.toLocaleString('en-PK')}`
}

export function formatWeight(totalGrams: number): string {
  if (totalGrams >= 1000) {
    const kg = totalGrams / 1000
    return `${Number.isInteger(kg) ? kg : Number(kg.toFixed(2))} KG`
  }
  return totalGrams % 100 === 0 ? `${totalGrams}g` : `${totalGrams} g`
}

export type WhatsAppOrderDetails = {
  productName: string
  weight: string
  quantity: number
  unitPrice: number
  totalWeight: string
  totalAmount: number
}

export function buildWhatsAppOrderMessage(order: WhatsAppOrderDetails): string {
  return [
    'Hello! I would like to place an order:',
    `Product: ${order.productName}`,
    `Weight: ${order.weight}`,
    `Quantity: ${order.quantity}`,
    `Price per unit: ${formatPrice(order.unitPrice)}`,
    `Total quantity: ${order.totalWeight}`,
    `Total amount: ${formatPrice(order.totalAmount)}`,
    'Please confirm availability and delivery details.',
  ].join('\n')
}

export function buildOrderWhatsAppUrl(order: WhatsAppOrderDetails): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppOrderMessage(order))}`
}

export function buildWhatsAppUrl(productName?: string, weight?: string): string {
  const message = productName
    ? `Hi H&R Dry Fruits, I want to order ${productName} (${weight}).`
    : 'Hi H&R Dry Fruits, I’d like to place an order.'
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildLocalBusinessSchema(siteOrigin: string) {
  return {
    '@type': 'LocalBusiness',
    '@id': `${siteOrigin}/#business`,
    name: SITE.name,
    url: `${siteOrigin}/`,
    image: `${siteOrigin}${SITE.ogDefaultImage}`,
    telephone: [SITE.phone, SITE.secondaryPhone],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      addressCountry: SITE.address.addressCountry,
    },
  }
}

export function isPlaceholderSiteUrl(url: string): boolean {
  return url.includes('.example')
}
