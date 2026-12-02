import type { SProductListItem, SProductListVariant } from '@macmotp/sirius-ui-ecommerce'
import { overviewHash } from '../routes'

const images = `${import.meta.env.BASE_URL}images/product-lists`

const bottle: SProductListItem = {
  id: 'bottle',
  name: 'Ridge Bottle',
  price: '$34',
  subtitle: 'Ember · 750 ml',
  imageSrc: `${images}/bottle.webp`,
  imageAlt: 'Orange insulated bottle with a black loop cap',
}

const drySack: SProductListItem = {
  id: 'dry-sack',
  name: 'Creek Dry Sack',
  price: '$28',
  subtitle: 'Fern · 8 L',
  imageSrc: `${images}/dry-sack.webp`,
  imageAlt: 'Olive ripstop dry sack with a buckled roll-top closure',
  description: 'Pack a change of clothes away from wet gear. Roll the mouth down and clip it shut to keep out rain and splashes.',
  options: '4 L, 8 L, 12 L',
}

const lantern: SProductListItem = {
  id: 'lantern',
  name: 'Dusk Lantern',
  price: '$48',
  subtitle: 'Graphite · USB-C',
  imageSrc: `${images}/lantern.webp`,
  imageAlt: 'Graphite camp lantern with a frosted diffuser and folding carry handle',
  description: 'A dimmable camp light with a folding handle that doubles as a hanging loop for the inside of a tent.',
  options: 'Warm or neutral light',
}

interface ProductListExample {
  value: SProductListVariant
  label: string
  title: string
  products: SProductListItem[]
}

export const productListExamples: ProductListExample[] = [
  {
    value: 'inline',
    label: 'Inline',
    title: 'Weekend essentials',
    products: [
      bottle,
      {
        id: 'pouch',
        name: 'Wayfinder Pouch',
        price: '$24',
        subtitle: 'Slate Blue · 1 L',
        imageSrc: `${images}/pouch.webp`,
        imageAlt: 'Slate-blue ripstop zip pouch with a cord pull',
      },
      drySack,
      lantern,
    ],
  },
  {
    value: 'tall',
    label: 'Tall images',
    title: 'Layers for the trail',
    products: [
      {
        id: 'shell',
        name: 'Ridgeline Shell',
        price: '$148',
        subtitle: 'Ember · Packable wind shell',
        imageSrc: `${images}/shell.webp`,
        imageAlt: 'Hiker wearing an ember-orange hooded shell beside a rock face',
      },
      {
        id: 'overshirt',
        name: 'Timber Overshirt',
        price: '$92',
        subtitle: 'Midnight · Cotton ripstop',
        imageSrc: `${images}/overshirt.webp`,
        imageAlt: 'Hiker wearing a navy ripstop overshirt among pine trees',
      },
      {
        id: 'vest',
        name: 'Meadow Vest',
        price: '$86',
        subtitle: 'Oat · Four cargo pockets',
        imageSrc: `${images}/vest.webp`,
        imageAlt: 'Hiker in an oat-colored cargo vest in a mountain meadow',
      },
    ],
  },
  {
    value: 'compact',
    label: 'Small',
    title: 'Trail add-ons',
    products: [
      {
        id: 'socks',
        name: 'Merino Trail Socks',
        price: '$18',
        subtitle: 'Sage',
        imageSrc: `${images}/socks.webp`,
        imageAlt: 'Rolled sage hiking socks with cream cuffs',
      },
      {
        id: 'cup',
        name: 'Summit Cup',
        price: '$26',
        subtitle: 'Titanium · 350 ml',
        imageSrc: `${images}/cup.webp`,
        imageAlt: 'Titanium camp cup with a folding wire handle',
      },
      {
        id: 'strap',
        name: 'Gear Strap',
        price: '$9',
        subtitle: 'Rust · 60 cm',
        imageSrc: `${images}/strap.webp`,
        imageAlt: 'Coiled rust-red gear strap with a black buckle',
      },
      {
        id: 'seat-pad',
        name: 'Foldaway Seat Pad',
        price: '$16',
        subtitle: 'Cobalt',
        imageSrc: `${images}/seat-pad.webp`,
        imageAlt: 'Folded blue foam seat pad held by a black elastic band',
      },
    ],
  },
  {
    value: 'detailed',
    label: 'Full details',
    title: 'Gear for an overnight trip',
    products: [
      {
        id: 'daypack',
        name: 'Trailhead Daypack',
        price: '$96',
        subtitle: 'Moss · Ripstop',
        href: overviewHash,
        imageSrc: `${import.meta.env.BASE_URL}images/trailhead-front.webp`,
        imageAlt: 'Front of the moss-green Trailhead Daypack',
        description: 'A padded back panel and adjustable side straps keep the load close. The front zip pocket gives you quick access to small items.',
        options: '16 L, 22 L, 28 L',
      },
      drySack,
      lantern,
    ],
  },
]
