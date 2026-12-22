import { useEffect, useRef, useState, type ReactNode } from 'react'
import { details } from './product-details'

const phone = '+923152183246'
const secondaryPhone = '+923112937484'
const locationName = 'Garden, Karachi, Pakistan'
const siteOrigin = (import.meta.env.VITE_SITE_URL?.trim() || '').replace(/\/+$/, '')
const links = [['Products', 'products'], ['Offers', 'offers'], ['Why Us', 'why-us'], ['FAQ', 'faq'], ['Contact', 'contact']]
type Product = { name: string; image: keyof typeof details; alt: string; options: [string, number][]; offer?: boolean }
const products: Product[] = [
  { name: 'Chalghoza (Pine Nuts)', image: 'chalghoza', alt: 'Chalghoza pine nuts in their shells', options: [['1/2 kg', 3500]] },
  { name: 'Almond with Shell', image: 'almond-shell', alt: 'Almonds with shell', options: [['1 kg', 1500]] },
  { name: 'Almond without Shell', image: 'almond-kernel', alt: 'Almonds without shell', options: [['1 kg', 3600]] },
  { name: 'Walnuts with Shell', image: 'walnut-shell', alt: 'Whole walnuts with shell', options: [['1 kg', 1300]] },
  { name: 'Walnuts without Shell', image: 'walnut-kernel', alt: 'Shelled walnut halves', options: [['1 kg', 2800]] },
  { name: 'Hunzai Chocolate Khilawo', image: 'khilawo', alt: 'Hunzai Chocolate Khilawo pieces', options: [['1/2 kg', 1700], ['1 kg', 3400]], offer: true },
  { name: 'Pure Honey', image: 'honey', alt: 'Pure amber honey in a glass jar with a wooden dipper', options: [['1/2 kg', 1700], ['1 kg', 3300]], offer: true },
  { name: 'Kaajo Cashew', image: 'cashew', alt: 'Whole creamy cashew nuts', options: [['1 kg', 5000]] },
  { name: 'Salajeet', image: 'salajeet', alt: 'Black salajeet resin in a small bowl', options: [['10 g', 700]] },
  { name: 'Kishmish Saddar Khaani', image: 'saddar-khaani', alt: 'Long golden-green Saddar Khaani raisins', options: [['1 kg', 1800]] },
  { name: 'Kishmish Normal', image: 'kishmish', alt: 'Dark brown kishmish raisins', options: [['1 kg', 1600]] },
  { name: 'Anjir Figs', image: 'anjir', alt: 'Whole and sliced dried anjir figs', options: [['1 kg', 3200]] },
]
const productPath = (product: Product) => `/products/${details[product.image][0]}/`
export const productPages = products.map((product) => ({
  path: productPath(product),
  title: `Buy ${product.name} in Karachi | H&R Dry Fruits`,
  description: `${product.name} from H&R Dry Fruits in Garden, Karachi. ${product.options.map(([weight, cost]) => `${weight}: Rs. ${cost}`).join(' or ')}. Order by WhatsApp or phone.`,
  image: `/images/${product.image}.webp`,
  alt: product.alt,
}))

const faqs = [
  ['How long does delivery take?', 'Delivery time depends on your location. Share your address on WhatsApp or by phone so we can confirm an estimate before you order.'],
  ['How fresh are the dry fruits?', 'We check our dry fruits for freshness and pack them carefully. Ask us if you’d like to know more about the current batch.'],
  ['What payment options are available?', 'Please ask us on WhatsApp or by phone. We’ll confirm the payment options for your order before you place it.'],
  ['Is there a minimum order?', 'Ask us when you order so we can confirm any minimum for your delivery area. The available pack sizes are shown in the price list.'],
  ['How do I place an order?', 'Choose a product and pack size, then tap “Order on WhatsApp” to open a message with your selection. You can also call 0315-2183246 to order.'],
]

const paths = {
  phone: <path d="M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2z"/>,
  whatsapp: <><path d="M20.4 3.8A11 11 0 0 0 3.1 17L2 22l5-1.3A11 11 0 0 0 22 11.9a11 11 0 0 0-1.6-8.1Z" transform="translate(1 1) scale(.91)"/><path d="M8 7.1c-.3 0-.6 0-.9.3-.3.4-1 1-.9 2.3.1 1.3 1 2.5 1.2 2.7.2.1 1.8 2.9 4.5 3.9 2.2.8 2.7.6 3.2.5.5-.1 1.6-.7 1.8-1.2.2-.6.2-1.1.1-1.2-.1-.2-.4-.3-.8-.5l-1.7-.8c-.3-.1-.6-.2-.8.2l-.8 1c-.2.3-.4.3-.8.1-.3-.1-1.4-.5-2.4-1.5-.9-.7-1.4-1.7-1.6-2-.2-.3 0-.5.1-.7l.6-.7c.1-.2.2-.4.1-.6L8.5 7.7c-.2-.6-.4-.6-.5-.6Z" fill="currentColor" stroke="none"/></>,
  truck: <><path d="M2 5h13v12H2zM15 9h4l3 4v4h-7M2 9h5m-5 4h3"/><circle cx="7" cy="18" r="2" fill="var(--icon-bg, white)"/><circle cx="18" cy="18" r="2" fill="var(--icon-bg, white)"/></>,
  shield: <><path d="M12 22s8-3.5 8-11V5l-8-3-8 3v6c0 7.5 8 11 8 11Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  leaf: <><path d="M20 3C11 3 5 6 5 13a6 6 0 0 0 6 6c7 0 10-7 9-16ZM3 21 15 9"/></>,
  tag: <><path d="M3 4h8l10 10-7 7L3 10z"/><circle cx="7" cy="8" r="1"/></>,
  box: <><path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12M3 7l9 5 9-5M7.5 4.5l9 5v4"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
}

function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const wrap = 'mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12'
const price = (value: number) => `Rs. ${value.toLocaleString('en-PK')}`
const whatsapp = (name?: string, weight?: string) => `https://wa.me/923152183246?text=${encodeURIComponent(name ? `Hi H&R Dry Fruits, I want to order ${name} (${weight}).` : 'Hi H&R Dry Fruits, I’d like to place an order.')}`

function Photo({ file, alt, className, hero = false, priority = false }: { file: string; alt: string; className: string; hero?: boolean; priority?: boolean }) {
  const [error, setError] = useState(false)
  const sources = { width: hero ? 1536 : 378, height: hero ? 864 : 334 }
  return error
    ? <span role="img" aria-label={alt} className={`${className} grid place-content-center gap-2 bg-[#49372a] px-3 text-center text-sm text-cream`}><Icon name="leaf" className="mx-auto size-6" />Image unavailable</span>
    : <img {...sources} className={className} src={`/images/${file}.webp`} alt={alt} loading={hero || priority ? 'eager' : 'lazy'} fetchPriority={hero || priority ? 'high' : undefined} onError={() => setError(true)} />
}

function Logo({ tagline = true }: { tagline?: boolean }) {
  return <a href="/#top" aria-label="H&R Dry Fruits home" className="inline-flex min-h-11 items-center gap-3">
    <span className="grid min-h-[54px] min-w-[66px] content-center rounded border border-gold/70 px-1.5 text-center text-gold">
      <span className="font-display text-[27px] leading-[1.05] font-bold">H&R</span>
      <span className="text-xs leading-tight font-semibold">DRY FRUITS</span>
    </span>
    {tagline && <span className="hidden text-sm leading-snug text-cream sm:block">Fresh &amp; Pure<span className="sr-only"> - </span><br /><span className="text-[#e8cd8d]">Best Quality</span></span>}
  </a>
}

function OrderLink({ call = false, dark = false, small = false, product, weight }: { call?: boolean; dark?: boolean; small?: boolean; product?: string; weight?: string }) {
  return <a
    href={call ? `tel:${phone}` : whatsapp(product, weight)}
    target={call ? undefined : '_blank'}
    rel={call ? undefined : 'noopener noreferrer'}
    aria-label={product ? (call ? `Call us to order ${product}` : `Order ${product}, ${weight}, on WhatsApp`) : undefined}
    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border text-center text-sm leading-tight font-bold transition-colors ${small ? 'px-1.5 py-2.5' : 'gap-2.5 px-4 py-3 sm:px-5'} ${call ? `border-gold ${dark ? 'text-[#ffe1a1] hover:bg-white/10' : 'text-forest hover:bg-[#faf0d9]'}` : 'border-transparent bg-whatsapp text-[#09291c] hover:bg-[#44e07d]'}`}
  >
    <Icon name={call ? 'phone' : 'whatsapp'} className="size-[18px] shrink-0" />{call ? 'Call Us' : 'Order on WhatsApp'}
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <>
    <div id="top" className="bg-[#dfbc6b] px-4 py-2 text-center text-sm font-semibold text-[#272014]">
      <span className="inline-flex items-center justify-center gap-2"><Icon name="truck" className="hidden size-4 sm:block" />Home Delivery Available <span aria-hidden="true" className="text-[#725422]">|</span> Call or WhatsApp to Order</span>
    </div>
    <header className="sticky top-0 z-30 bg-forest text-white shadow-[0_3px_12px_#13251a2b]" onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() } }}>
      <div className={`${wrap} flex min-h-[76px] items-center justify-between gap-3 lg:min-h-[84px]`}>
        <Logo />
        <nav aria-label="Main navigation" id="main-navigation" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-t border-white/20 bg-forest px-4 py-3 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {links.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded px-2 text-sm font-semibold hover:text-[#f4d48f] lg:px-0">{label}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3"><OrderLink small /><button id="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded border border-white/35 lg:hidden"><Icon name={open ? 'close' : 'menu'} /></button></div>
      </div>
    </header>
  </>
}

function SectionTitle({ kicker, children, description }: { kicker: string; children: ReactNode; description?: string }) {
  return <div className="mx-auto mb-8 max-w-xl text-center sm:mb-10">
    <div className="mb-2 flex items-center justify-center gap-2.5 text-xs font-bold tracking-[.17em] text-[#78591f] uppercase"><span className="h-px w-6 bg-gold" />{kicker}<span className="h-px w-6 bg-gold" /></div>
    <h2 className="font-display text-[34px] leading-tight font-bold text-forest sm:text-[44px]">{children}</h2>
    {description && <p className="mt-3 text-sm leading-6 text-[#524b3e] sm:text-base">{description}</p>}
  </div>
}

function ProductCard({ product }: { product: Product }) {
  return <article id={product.image} className="flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-[#eadfc9] bg-white shadow-[0_3px_12px_#4c33130c]">
    <div className="relative">
      <Photo file={product.image} alt={`${product.alt}, ${product.options.map(([pack]) => pack).join(' or ')}, H&R Dry Fruits`} className="aspect-[1.38] w-full object-cover" />
      {product.offer && <span className="absolute top-2 left-2 rounded-full bg-maroon px-2.5 py-1 text-xs font-bold text-white sm:top-3 sm:left-3">10% OFF</span>}
    </div>
    <div className="flex grow flex-col p-2.5 sm:p-4">
      <h3 className="font-display text-lg leading-tight font-bold text-forest sm:text-[21px]"><a href={productPath(product)} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{product.name}</a></h3>
      <ProductOrder product={product} compact />
      <a href={productPath(product)} aria-label={`View details for ${product.name}`} className="mt-1 inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline">View details <Icon name="arrow" className="size-4" /></a>
    </div>
  </article>
}

function ProductOrder({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [size, setSize] = useState(0)
  const [weight, amount] = product.options[size]
  return <>
      {!compact && <p className="text-sm font-semibold text-forest">Pack size</p>}
      {product.options.length === 1 ? <p className="mt-2 text-sm text-[#544a39]">{weight}</p> :
        <div role="group" aria-label={`${product.name} pack size`} className="mt-2 flex flex-wrap gap-1.5">
          {product.options.map(([option, cost], i) => <button type="button" key={option} aria-pressed={i === size} onClick={() => setSize(i)} className={`min-h-11 rounded-md border px-2 py-1 text-left text-sm leading-tight ${i === size ? 'border-forest bg-forest font-semibold text-white' : 'border-[#cbb78c] text-forest hover:bg-cream'}`}><span className="block">{option}</span><span className="block">{price(cost)}</span></button>)}
        </div>}
      <div className="mt-auto pt-3"><span aria-live="polite" className="inline-block rounded-full bg-maroon px-3 py-1.5 text-sm leading-tight font-bold text-white">{price(amount)}</span></div>
      <div className={compact ? 'mt-3 grid gap-2' : 'mt-5 flex flex-wrap gap-3'}><OrderLink small={compact} product={product.name} weight={weight} /><OrderLink small={compact} call product={product.name} /></div>
  </>
}

const trust = [
  { icon: 'truck', title: 'Home Delivery', copy: 'Delivered to your door' },
  { icon: 'shield', title: '100% Pure & Fresh', copy: 'Quality in every pack' },
  { icon: 'leaf', title: 'Natural & Healthy', copy: 'Simple, natural goodness' },
  { icon: 'whatsapp', title: 'WhatsApp Support', copy: 'Easy ordering and help' },
] as const
const reasons = [
  { icon: 'leaf', title: 'Pure & Fresh', copy: 'We select dry fruits for freshness and taste.' },
  { icon: 'tag', title: 'Fair Prices', copy: 'Clear pack sizes and prices so you know what you’re paying.' },
  { icon: 'box', title: 'Carefully Packed', copy: 'Each order is packed with care for the trip to your door.' },
  { icon: 'truck', title: 'Home Delivery', copy: 'Place your order by phone or WhatsApp and we’ll confirm delivery.' },
] as const

const businessSchema = { '@type': 'LocalBusiness', name: 'H&R Dry Fruits', telephone: [phone, secondaryPhone], address: { '@type': 'PostalAddress', streetAddress: 'Garden', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' } }
function productSchema(product: Product) {
  return {
    '@type': 'Product', name: product.name, image: `${siteOrigin}/images/${product.image}.webp`,
    url: `${siteOrigin}${productPath(product)}`, description: details[product.image][2],
    brand: { '@type': 'Brand', name: 'H&R Dry Fruits' },
    offers: product.options.map(([weight, cost]) => ({ '@type': 'Offer', name: `${product.name} (${weight})`, price: cost, priceCurrency: 'PKR', url: whatsapp(product.name, weight) })),
  }
}
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    businessSchema,
    ...products.map(productSchema),
    { '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ],
}

function PhoneNumbers() {
  return <ul className="space-y-1">
    {[[phone, '0315-2183246'], [secondaryPhone, '0311-2937484']].map(([number, label]) =>
      <li key={number}><a href={`tel:${number}`} className="inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"><Icon name="phone" className="size-4 text-[#e8cb88]" />{label}</a></li>)}
  </ul>
}

export default function App({ pathname = '/' }: { pathname?: string }) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const product = products.find((item) => productPath(item) === `${path}/`)
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
    <Header />
    {product ? <ProductPage product={product} /> : path === '/' ? <Home /> :
      <main id="main" className={`${wrap} py-20`}><h1 className="font-display text-4xl font-bold text-forest">Page not found</h1><a className="mt-3 inline-flex min-h-11 items-center text-forest underline" href="/#products">Back to all products</a></main>}
    <footer className="bg-forest pt-9 text-cream">
      <div className={`${wrap} grid gap-6 pb-7 sm:grid-cols-[1.25fr_1fr_1fr]`}>
        <div><Logo /><p className="mt-3 max-w-xs text-sm leading-6">Premium dry fruits, nuts and more. Order by phone or WhatsApp for home delivery.</p><p className="mt-2 text-sm">{locationName}</p></div>
        <nav aria-label="Footer navigation"><h2 className="font-display text-lg font-bold text-[#f4d791]">Quick Links</h2><div className="mt-1 flex max-w-xs flex-wrap gap-x-4">{links.map(([label, id]) => <a key={id} href={`/#${id}`} className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">{label}</a>)}</div></nav>
        <div><h2 className="font-display text-lg font-bold text-[#f4d791]">Phone Orders</h2><PhoneNumbers /></div>
      </div>
      <div className="border-t border-white/20"><div className={`${wrap} py-4 pr-20 text-sm`}>© {new Date().getFullYear()} H&amp;R Dry Fruits. All rights reserved.</div></div>
    </footer>
    <a href={whatsapp()} aria-label="Chat with H&R Dry Fruits on WhatsApp" target="_blank" rel="noopener noreferrer" className="fixed right-4 bottom-4 z-20 grid size-[54px] place-items-center rounded-full border-2 border-white bg-whatsapp text-[#09291c] shadow-lg hover:bg-[#44e07d] sm:right-6 sm:bottom-6 sm:size-[60px]"><Icon name="whatsapp" className="size-7" /></a>
  </>
}

function ProductPage({ product }: { product: Product }) {
  const [, category, description, serving] = details[product.image]
  return <main id="main">
    <div className={`${wrap} pb-10 sm:pb-14`}>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 py-2 text-sm text-[#574c3b]">
        <a className="inline-flex min-h-11 items-center font-semibold text-forest underline-offset-4 hover:underline" href="/#products">All products</a>
        <span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
      </nav>
      <article className="grid overflow-hidden rounded-2xl border border-[#e1d2ae] bg-white shadow-[0_8px_25px_#35270d10] md:grid-cols-2">
        <div className="relative overflow-hidden bg-[#eadfc9]">
          <Photo priority file={product.image} alt={`${product.alt}, H&R Dry Fruits`} className="aspect-[1.15] w-full object-cover md:absolute md:inset-0 md:h-full" />
          {product.offer && <span className="absolute top-4 left-4 rounded-full bg-maroon px-3 py-1 text-xs font-bold text-white">10% OFF</span>}
        </div>
        <div className="p-5 sm:p-8 lg:p-10">
          <p className="text-xs font-bold tracking-[.16em] text-[#78591f] uppercase">The H&amp;R Collection / {category}</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.1] font-bold text-forest">{product.name}</h1>
          <p className="mt-4 text-base leading-7 text-[#524b3e]">{description}</p>
          <div className="mt-5 rounded-xl border border-[#ebdec2] bg-cream p-4 sm:p-5">
            <ProductOrder product={product} />
            <p className="mt-3 text-sm leading-6 text-[#524b3e]">WhatsApp opens a message with your selected pack. Prefer to speak to us? Call to confirm availability and delivery.</p>
          </div>
        </div>
      </article>
      <section aria-labelledby="about-product" className="mt-7 grid gap-4 rounded-xl border border-[#e8dcc4] bg-[#f6edda] p-5 sm:mt-9 sm:grid-cols-[1.6fr_1fr] sm:gap-8 sm:p-7">
        <div>
          <h2 id="about-product" className="font-display text-2xl font-bold text-forest">{product.image === 'salajeet' ? 'Before ordering' : 'How to enjoy it'}</h2>
          <p className="mt-2 text-base leading-7 text-[#524b3e]">{serving}</p>
        </div>
        <div className="border-t border-[#dbcba6] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <div className="flex items-center gap-2 font-semibold text-forest"><Icon name="pin" /> Home delivery</div>
          <p className="mt-2 text-sm leading-6 text-[#524b3e]">Based in {locationName}. Share your address for a delivery estimate before ordering.</p>
        </div>
      </section>
    </div>
    <RelatedProducts product={product} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [productSchema(product), businessSchema] }).replace(/</g, '\\u003c') }} />
  </main>
}

function RelatedProducts({ product }: { product: Product }) {
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const category = details[product.image][1]
  const related = products.filter((item) => item !== product)
    .sort((a, b) => Number(details[b.image][1] === category) - Number(details[a.image][1] === category)).slice(0, 6)

  function updateEdges() {
    const list = track.current
    if (list) setEdges({ start: list.scrollLeft < 2, end: list.scrollWidth - list.clientWidth - list.scrollLeft < 2 })
  }
  useEffect(() => {
    const list = track.current
    if (!list) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  function slide(direction: number) {
    const list = track.current
    const first = list?.children[0]
    const second = list?.children[1]
    if (list && first && second) list.scrollBy({
      left: direction * (second.getBoundingClientRect().left - first.getBoundingClientRect().left),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return <section aria-labelledby="related-heading" className="border-t border-[#e9dec9] bg-[#f8f0de] py-10 sm:py-13">
    <div className={wrap}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.16em] text-[#78591f] uppercase">Explore the collection</p>
          <h2 id="related-heading" className="mt-1 font-display text-[32px] leading-tight font-bold text-forest sm:text-[42px]">You might also like</h2>
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((direction) => <button key={direction} type="button" aria-label={direction < 0 ? 'Previous related products' : 'Next related products'} aria-controls="related-product-track" disabled={direction < 0 ? edges.start : edges.end} onClick={() => slide(direction)} className="grid size-11 place-items-center rounded-full border border-[#ab914d] bg-white text-forest hover:bg-forest hover:text-white disabled:cursor-default disabled:bg-[#ebdfc3] disabled:text-[#716249]"><Icon name="arrow" className={`size-5 ${direction < 0 ? 'rotate-180' : ''}`} /></button>)}
        </div>
      </div>
      <ul id="related-product-track" ref={track} onScroll={updateEdges} className="grid snap-x snap-mandatory auto-cols-[minmax(0,76%)] grid-flow-col gap-3 overflow-x-auto px-1 pt-1 pb-4 sm:auto-cols-[calc((100%-1.5rem)/3)] lg:auto-cols-[calc((100%-2.25rem)/4)]">
        {related.map((item) => <li key={item.image} className="min-w-0 snap-start">
          <a href={productPath(item)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e4d7bc] bg-white text-forest shadow-sm">
            <Photo file={item.image} alt={item.alt} className="aspect-[1.65] w-full object-cover" />
            <div className="flex grow flex-col p-4">
              <h3 className="font-display text-lg leading-tight font-bold underline-offset-4 group-hover:underline sm:text-xl">{item.name}</h3>
              <p className="mt-2 text-sm text-[#524b3e]">{item.options.length > 1 ? 'From ' : `${item.options[0][0]} · `}{price(item.options[0][1])}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-bold">View product <Icon name="arrow" className="size-4" /></span>
            </div>
          </a>
        </li>)}
      </ul>
    </div>
  </section>
}

function Home() {
  return <>
    <main id="main">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest text-white">
        <Photo file="mixed-nuts" alt="Wooden bowl filled with mixed nuts and dry fruits, H&R Dry Fruits" hero className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] lg:object-[center_54%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#10251cee_0%,#10251cdc_43%,#10251c58_100%)] sm:bg-[linear-gradient(90deg,#10241cf7_0%,#11241ce8_25%,#19251bb8_45%,#1f231829_65%,#211e1500_100%)]" />
        <div className={`${wrap} flex min-h-[444px] items-center py-14 sm:min-h-[485px] lg:min-h-[507px]`}>
          <div className="max-w-[675px]">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dfbc6b]/65 bg-[#17291c]/90 px-3 py-1.5 text-xs font-bold tracking-[.13em] text-[#f6d792] uppercase"><Icon name="leaf" className="size-4" /> Fresh &amp; Pure <span aria-hidden="true">·</span> Best Quality</div>
            <h1 id="hero-title" className="font-display text-[clamp(2.55rem,6vw,4.4rem)] leading-[1.07] font-bold tracking-[-.025em]">Premium Dry Fruits,<br className="hidden sm:block" /> <span className="text-[#f0ce82]">100% Pure &amp; Fresh</span></h1>
            <p className="mt-5 max-w-[470px] text-base leading-relaxed text-[#fff5e4] sm:text-lg">Chalghoza, almonds, walnuts, cashews, Hunzai Chocolate Khilawo, pure honey and more, delivered to your door.</p>
            <div className="mt-7 flex flex-wrap gap-3"><OrderLink /><OrderLink call dark /></div>
          </div>
        </div>
      </section>

      <div className="border-b border-[#e8dcc4] bg-[#f6edda]">
        <ul className={`${wrap} grid grid-cols-2 gap-x-2 gap-y-5 py-5 md:grid-cols-4 md:gap-x-4 md:py-6`}>
          {trust.map(item => <li key={item.title} className="flex items-center gap-2 sm:gap-3 md:border-r md:border-[#ddccaa] md:last:border-r-0">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eee0be] text-forest [--icon-bg:#eee0be] sm:size-11"><Icon name={item.icon} className="size-5 sm:size-6" /></span>
            <div><div className="text-sm leading-tight font-bold text-forest">{item.title}</div><p className="mt-1 hidden text-sm leading-tight text-[#534938] sm:block">{item.copy}</p></div>
          </li>)}
        </ul>
      </div>

      <section id="offers" className={`${wrap} py-12 sm:py-15`}>
        <SectionTitle kicker="A little extra">Special Offers</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {products.filter(product => product.offer).map(product => <article key={product.image} className="relative isolate flex min-h-[146px] items-center gap-3 overflow-hidden rounded-xl border border-[#dfc78b] bg-[#f4e8cb] p-3 sm:min-h-[158px] sm:gap-5 sm:p-5">
            <Photo file={product.image} alt={`${product.alt}, H&R Dry Fruits special offer`} className="absolute inset-y-0 right-0 -z-20 h-full w-[53%] object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f4e8cb_47%,#f4e8cbeb_60%,#f4e8cb10_100%)]" />
            <div className="relative grid size-[72px] shrink-0 place-content-center rounded-full border-2 border-[#9d6d20] bg-[linear-gradient(140deg,#ffe9a6,#d5a241_70%,#ffe09a)] text-center text-[#38280e] shadow-[0_3px_8px_#69451140] before:absolute before:inset-1 before:rounded-full before:border before:border-dashed before:border-[#765020] sm:size-[88px]">
              <span className="font-display text-[24px] leading-none font-bold sm:text-[29px]">10%</span><span className="mt-1 text-xs leading-none font-bold tracking-widest">OFF</span>
            </div>
            <div className="rounded bg-[#f4e8cb]/95 pr-1">
              <h3 className="max-w-[215px] font-display text-xl leading-tight font-bold text-forest sm:text-[25px]"><span className="sr-only">10% off on </span>{product.name}</h3>
              <a href={productPath(product)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline-offset-4 hover:underline">View offer <Icon name="arrow" className="size-4" /></a>
            </div>
          </article>)}
        </div>
      </section>

      <section id="products" className="border-y border-[#e9dec9] bg-[#f8f0de] py-12 sm:py-16">
        <div className={wrap}>
          <SectionTitle kicker="The H&R collection" description="Choose your favourites and order directly on WhatsApp or by phone.">Our Price List</SectionTitle>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{products.map(product => <ProductCard key={product.image} product={product} />)}</div>
        </div>
      </section>

      <section id="why-us" className={`${wrap} py-12 sm:py-16`}>
        <SectionTitle kicker="The H&R difference">Why Choose H&amp;R?</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{reasons.map(item => <article key={item.title} className="rounded-xl border border-[#eadfc9] bg-white p-3.5 shadow-sm sm:p-5">
          <div className="mb-3 grid size-11 place-items-center rounded-full bg-[#f4e8cc] text-forest [--icon-bg:#f4e8cc]"><Icon name={item.icon} /></div>
          <h3 className="font-display text-lg font-bold text-forest sm:text-xl">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#524b3e]">{item.copy}</p>
        </article>)}</div>
      </section>

      <section id="faq" className="border-y border-[#e9dec9] bg-[#f8f0de] py-12 sm:py-16">
        <div className={wrap}>
          <SectionTitle kicker="Good to know">Frequently Asked Questions</SectionTitle>
          <div className="mx-auto grid max-w-3xl gap-3">{faqs.map(([question, answer]) => <details key={question} className="group rounded-xl border border-[#e5d5b7] bg-white">
            <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold text-forest sm:px-5 sm:text-base">{question}<Icon name="chevron" className="size-5 shrink-0 group-open:rotate-180" /></summary>
            <p className="px-4 pb-4 text-sm leading-6 text-[#524b3e] sm:px-5 sm:text-base">{answer}</p>
          </details>)}</div>
        </div>
      </section>

      <section id="contact" className={`${wrap} py-12 sm:py-16`}>
        <div className="grid gap-6 rounded-2xl border border-[#9d823f] bg-forest px-5 py-8 text-cream sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12 lg:py-10">
          <div><div className="mb-2 text-xs font-bold tracking-[.17em] text-[#e9cb89] uppercase">Get in touch</div>
            <h2 className="font-display text-[34px] leading-tight font-bold sm:text-[44px]">Contact H&amp;R Dry Fruits</h2>
            <p className="mt-3 text-base">Home Delivery Available</p>
            <p className="mt-2 flex items-center gap-2 text-sm"><Icon name="pin" className="size-5 text-[#e8cb88]" />{locationName}</p>
            <div className="mt-5 flex flex-wrap gap-3"><OrderLink /><OrderLink call dark /></div>
          </div>
          <address className="border-t border-[#daba725c] pt-4 text-sm not-italic lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"><span className="font-bold text-[#f4d791]">Call to order</span><PhoneNumbers /></address>
        </div>
      </section>
    </main>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </>
}
