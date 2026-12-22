import { buildWhatsAppUrl, SITE } from './site'

export type ProductOption = {
  readonly weight: string
  readonly price: number
}

export type Product = {
  readonly id: string
  readonly slug: string
  readonly name: string
  readonly category: 'Nuts' | 'Specialties' | 'Dried fruit'
  readonly image: string
  readonly width: number
  readonly height: number
  readonly alt: string
  readonly description: string
  readonly servingHeading: string
  readonly serving: string
  readonly options: readonly ProductOption[]
  readonly offer?: boolean
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'chalghoza',
    slug: 'chalghoza-pine-nuts',
    name: 'Chalghoza (Pine Nuts)',
    category: 'Nuts',
    image: '/images/chalghoza.webp',
    width: 378,
    height: 334,
    alt: 'Chalghoza pine nuts in their shells',
    description:
      'Chalghoza are slender pine nuts with a delicate, buttery kernel under a firm shell. This half-kilo pack is a good choice for a dry fruit platter or for sharing over tea.',
    servingHeading: 'How to enjoy it',
    serving:
      'Crack the shell and discard it. Enjoy the kernels on their own, lightly toast them for a salad, or scatter a handful over pulao.',
    options: [{ weight: '1/2 kg', price: 3500 }],
  },
  {
    id: 'almond-shell',
    slug: 'almonds-with-shell',
    name: 'Almond with Shell',
    category: 'Nuts',
    image: '/images/almond-shell.webp',
    width: 378,
    height: 334,
    alt: 'Almonds with shell',
    description:
      'Whole almonds in their shells are a classic teatime snack. Crack just as many as you want from the 1 kg pack, and leave the rest in their shells until you need them.',
    servingHeading: 'How to enjoy it',
    serving:
      'Use a nutcracker and discard the shells. Toast the kernels or serve them with walnuts and dried fruit for a simple sharing platter.',
    options: [{ weight: '1 kg', price: 1500 }],
  },
  {
    id: 'almond-kernel',
    slug: 'almonds-without-shell',
    name: 'Almond without Shell',
    category: 'Nuts',
    image: '/images/almond-kernel.webp',
    width: 378,
    height: 334,
    alt: 'Almonds without shell',
    description:
      'Shelled almond kernels are ready to eat, chop, or grind. This 1 kg pack is handy for regular baking and snacking without the work of cracking whole almonds.',
    servingHeading: 'How to enjoy it',
    serving:
      'Chop the kernels into porridge or cake batter, slice them over kheer, or toss them with golden raisins for a sweet and crunchy snack.',
    options: [{ weight: '1 kg', price: 3600 }],
  },
  {
    id: 'walnut-shell',
    slug: 'walnuts-with-shell',
    name: 'Walnuts with Shell',
    category: 'Nuts',
    image: '/images/walnut-shell.webp',
    width: 378,
    height: 334,
    alt: 'Whole walnuts with shell',
    description:
      'Whole walnuts have a hard, wrinkled shell and a rich, earthy kernel. Choose the 1 kg in-shell pack if you prefer to crack walnuts a few at a time.',
    servingHeading: 'How to enjoy it',
    serving:
      'Crack the shells with a nutcracker and discard them. Serve the kernels with an apple salad or add them to a platter with dried figs.',
    options: [{ weight: '1 kg', price: 1300 }],
  },
  {
    id: 'walnut-kernel',
    slug: 'walnuts-without-shell',
    name: 'Walnuts without Shell',
    category: 'Nuts',
    image: '/images/walnut-kernel.webp',
    width: 378,
    height: 334,
    alt: 'Shelled walnut halves',
    description:
      'These shelled walnuts bring a rich, earthy flavour to snacks and recipes without the prep of cracking shells. The 1 kg pack is useful if you bake often or regularly add walnuts to breakfast.',
    servingHeading: 'How to enjoy it',
    serving:
      'Fold rough-chopped walnuts into banana bread or brownies. Try a few halves on yoghurt with honey, or mix them with raisins.',
    options: [{ weight: '1 kg', price: 2800 }],
  },
  {
    id: 'khilawo',
    slug: 'hunzai-chocolate-khilawo',
    name: 'Hunzai Chocolate Khilawo',
    category: 'Specialties',
    image: '/images/khilawo.webp',
    width: 378,
    height: 334,
    alt: 'Hunzai Chocolate Khilawo pieces',
    description:
      'Hunzai Chocolate Khilawo is a chewy, bite-sized sweet inspired by the dry fruit traditions of Hunza. Try the half-kilo pack or choose 1 kg to share with guests.',
    servingHeading: 'How to enjoy it',
    serving:
      'Serve a few pieces with tea or add them to a platter with nuts and dried figs. Ask us about ingredients and allergens before ordering if you have dietary restrictions.',
    options: [
      { weight: '1/2 kg', price: 1700 },
      { weight: '1 kg', price: 3400 },
    ],
    offer: true,
  },
  {
    id: 'honey',
    slug: 'pure-honey',
    name: 'Pure Honey',
    category: 'Specialties',
    image: '/images/honey.webp',
    width: 378,
    height: 334,
    alt: 'Pure amber honey in a glass jar with a wooden dipper',
    description:
      'This amber honey comes in 1/2 kg and 1 kg packs. Keep it on hand for breakfast, warm drinks, or a quick honey and lemon dressing.',
    servingHeading: 'How to enjoy it',
    serving:
      'Drizzle it over plain yoghurt with walnuts, spread it on toast, or stir a spoonful into a warm drink. Honey should not be given to children under one year old.',
    options: [
      { weight: '1/2 kg', price: 1700 },
      { weight: '1 kg', price: 3300 },
    ],
    offer: true,
  },
  {
    id: 'cashew',
    slug: 'kaajo-cashew',
    name: 'Kaajo Cashew',
    category: 'Nuts',
    image: '/images/cashew.webp',
    width: 378,
    height: 334,
    alt: 'Whole creamy cashew nuts',
    description:
      'Kaajo, also spelled kaju, are cashew kernels with a mild, creamy taste. The 1 kg pack works for sharing or keeping cashews handy for sweet and savoury cooking.',
    servingHeading: 'How to enjoy it',
    serving:
      'Stir cashews into pulao, chop them into biscuits, or blend them into a creamy sauce. Pair them with dark raisins for a simple snack.',
    options: [{ weight: '1 kg', price: 5000 }],
  },
  {
    id: 'salajeet',
    slug: 'salajeet',
    name: 'Salajeet',
    category: 'Specialties',
    image: '/images/salajeet.webp',
    width: 378,
    height: 334,
    alt: 'Black salajeet resin in a small bowl',
    description:
      'Salajeet, also known as shilajit, is offered in dark resin form in a 10 g pack. Ask H&R Dry Fruits about current batch details, labelling, and availability before you order.',
    servingHeading: 'Before ordering',
    serving:
      'If you have questions about whether salajeet is suitable for you, speak with a qualified healthcare professional before use.',
    options: [{ weight: '10 g', price: 700 }],
  },
  {
    id: 'saddar-khaani',
    slug: 'kishmish-saddar-khaani',
    name: 'Kishmish Saddar Khaani',
    category: 'Dried fruit',
    image: '/images/saddar-khaani.webp',
    width: 378,
    height: 334,
    alt: 'Long golden-green Saddar Khaani raisins',
    description:
      'Saddar Khaani kishmish are long, golden-green raisins with a chewy bite. This 1 kg pack is suited to sharing or adding sweetness to rice dishes and desserts.',
    servingHeading: 'How to enjoy it',
    serving:
      'Mix a handful with almonds, stir them through overnight oats, or add them to pulao and seviyan.',
    options: [{ weight: '1 kg', price: 1800 }],
  },
  {
    id: 'kishmish',
    slug: 'kishmish-normal',
    name: 'Kishmish Normal',
    category: 'Dried fruit',
    image: '/images/kishmish.webp',
    width: 378,
    height: 334,
    alt: 'Dark brown kishmish raisins',
    description:
      'These dark kishmish are everyday raisins for snacking, cooking, and baking. The 1 kg pack is a practical pantry choice when you use raisins regularly.',
    servingHeading: 'How to enjoy it',
    serving:
      'Fold them into buns or biscuits, stir them into porridge, or pair them with shelled walnuts for a quick snack.',
    options: [{ weight: '1 kg', price: 1600 }],
  },
  {
    id: 'anjir',
    slug: 'anjir-figs',
    name: 'Anjir Figs',
    category: 'Dried fruit',
    image: '/images/anjir.webp',
    width: 378,
    height: 334,
    alt: 'Whole and sliced dried anjir figs',
    description:
      'Anjir, or dried figs, are chewy with tiny seeds that give them a gentle crunch. The 1 kg pack works for teatime platters, everyday snacks, and baking.',
    servingHeading: 'How to enjoy it',
    serving:
      'Slice them onto a cheese board, chop them into oats, or serve them whole alongside walnuts and tea.',
    options: [{ weight: '1 kg', price: 3200 }],
  },
] as const

export const SPECIAL_OFFERS = PRODUCTS.filter((product) => product.offer)

export function getProductPath(product: Product): string {
  return `/products/${product.slug}/`
}

export function getProductPackSummary(product: Product): string {
  return product.options.map((opt) => `${opt.weight}: Rs. ${opt.price}`).join(' or ')
}

export function getRelatedProducts(product: Product, count = 6): Product[] {
  return PRODUCTS.filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, count)
}

export function buildProductSchema(product: Product, siteOrigin: string) {
  return {
    '@type': 'Product',
    name: product.name,
    category: product.category,
    image: `${siteOrigin}${product.image}`,
    url: `${siteOrigin}${getProductPath(product)}`,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: SITE.name,
    },
    offers: product.options.map((option) => ({
      '@type': 'Offer',
      name: `${product.name} (${option.weight})`,
      price: option.price,
      priceCurrency: 'PKR',
      url: buildWhatsAppUrl(product.name, option.weight),
    })),
  }
}
