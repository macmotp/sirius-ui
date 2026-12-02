import type { SProductFeatureImage, SProductFeatureItem, SProductFeaturesProps } from '@macmotp/sirius-ui-ecommerce'

function photo(name: string, alt: string): SProductFeatureImage {
  return { src: `${import.meta.env.BASE_URL}images/product-features/${name}.webp`, alt, width: 768, height: 512 }
}

const storage: SProductFeatureItem = {
  id: 'storage',
  title: 'Keep small gear within reach',
  description: 'Use the interior sleeve to separate flat items from the main compartment. Keep keys and trail snacks in the front zip pocket.',
  image: photo('storage', 'Open moss-green daypack packed with a rust-colored shell and a water bottle'),
}

const fabric: SProductFeatureItem = {
  id: 'fabric',
  title: 'Ripstop for the everyday scuffs',
  description: 'A water-resistant nylon shell sheds light splashes. The visible grid reinforces the fabric where it sees the most wear.',
  image: photo('fabric', 'Water droplets on olive ripstop nylon beside a black zipper'),
}

const carry: SProductFeatureItem = {
  id: 'carry',
  title: 'A padded back panel for long walks',
  description: 'Adjust the shoulder straps to bring the load closer to your back. Mesh padding keeps the contact points cushioned on the move.',
  image: photo('carry', 'Rear mesh padding and shoulder straps of the daypack resting on wooden boards'),
}

const trail: SProductFeatureItem = {
  id: 'trail',
  title: 'From commute to trailhead',
  description: 'Stow a light layer in the main compartment and keep your bottle in the side pocket when the route takes you out of town.',
  image: photo('trail', 'Moss-green daypack on a rock beside a misty alpine lake'),
}

export const daypackFeatureCards = [storage, fabric, carry]

export const productFeatureExamples: { value: string; label: string; section: SProductFeaturesProps }[] = [
  {
    value: 'intro',
    label: 'Header and description',
    section: {
      variant: 'intro',
      title: 'A closer look at the Trailhead Daypack',
      description: 'A weather-resistant everyday pack with room for a layer, lunch, and a change of clothes.',
      features: [storage, fabric],
    },
  },
  {
    value: 'specs',
    label: 'Technical specs',
    section: {
      variant: 'specs',
      title: 'Trailhead Daypack specifications',
      description: 'Compare capacities and check the materials, compartments, and care instructions before you pick a size.',
      image: trail.image,
      specs: [
        { id: 'capacity', label: 'Capacity options', value: '16 L, 22 L, and 28 L' },
        { id: 'shell', label: 'Shell', value: 'Water-resistant ripstop nylon' },
        { id: 'closure', label: 'Main closure', value: 'Zip opening' },
        { id: 'carry', label: 'Carry system', value: 'Adjustable shoulder straps and a padded mesh back panel' },
        { id: 'storage', label: 'Storage', value: 'Interior sleeve, front zip pocket, and side bottle pocket' },
        { id: 'care', label: 'Care', value: 'Spot clean with a damp cloth and leave unzipped to air dry' },
      ],
    },
  },
  {
    value: 'wide',
    label: 'Wide image details',
    section: {
      variant: 'wide',
      title: 'Built for the way you carry',
      description: 'See how the same pack handles a weekday load and a morning on the trail.',
      features: [trail, carry, storage],
    },
  },
  {
    value: 'tabs',
    label: 'Tabbed features',
    section: {
      variant: 'tabs',
      title: 'Explore the daypack',
      tabs: [
        { value: 'carry', label: 'Carry', features: [carry] },
        { value: 'materials', label: 'Materials', features: [fabric] },
        { value: 'storage', label: 'Storage', features: [storage] },
        { value: 'field-use', label: 'On the trail', features: [trail] },
      ],
    },
  },
]
