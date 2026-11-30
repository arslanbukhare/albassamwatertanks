const categories = [
  { id: 'fiber-water-tanks', name: 'Fiber Water Tanks', legacy: 'fiberglass-water-tanks.html', description: 'Moulded fiberglass water tanks for homes, commercial buildings, and project sites.' },
  { id: 'plastic-water-tanks', name: 'Plastic Water Tanks', legacy: 'plastic-water-tanks.html', description: 'Plastic water tanks for everyday storage in residential, commercial, and site settings.' },
  { id: 'septic-water-tanks', name: 'Septic Water Tanks', legacy: 'septic-tanks.html', description: 'Septic tanks in a range of capacities for on-site wastewater storage.' },
  { id: 'grp-panel-tanks', name: 'GRP Panel Tanks', legacy: 'grp-panel-tanks.html', description: 'Sectional GRP water tanks assembled from individual panels for project installations.' },
];

const fiberSmall = 'fiber-500, 800, 1000, 1200, 1500, 2000';
const inventory = [
  [
    [500, 690, 1100, fiberSmall, 'Horizontal Fiber Water Tank'],
    [800, 1020, 1780, fiberSmall],
    [1000, 1350, 2300, fiberSmall],
    [1200, 1230, 2500, fiberSmall],
    [1500, 1650, 2900, fiberSmall],
    [2000, 2400, 3800, fiberSmall, 'Horizontal Fiber Water Tank'],
    [2500, 2900, 4200, 'fiber-2500,3000'],
    [3000, 3300, 5100, 'fiber-2500,3000'],
    [4000, 4400, 7100, 'fiber-4000,500'],
    [5000, 5700, 8700, 'fiber-4000,500'],
    [6000, 6400, 9600, 'fiber-6000'],
    [8000, 8200, 11800, 'fiber-8000'],
    [10000, 9800, 17900, 'fiber-10000'],
    [15000, 17900, 26800, 'fiber-15000'],
    [20000, 22000, 33100, 'fiber-20000'],
  ],
  [
    [300, 500, 720, 'plastic-300,500,600'],
    [500, 650, 980, 'plastic-300,500,600'],
    [600, 700, 1050, 'plastic-300,500,600'],
    [800, 999, 1440, 'plastic-800,1000,1200'],
    [1000, 1250, 2100, 'plastic-800,1000,1200'],
    [1200, 1450, 2500, 'plastic-800,1000,1200'],
    [1500, 1650, 2700, 'plastic-1500'],
    [2000, 2150, 3700, 'plastic-2000,3000'],
    [3000, 3200, 4600, 'plastic-2000,3000'],
    [5000, 5300, 8300, 'plastic-5000'],
  ],
  [
    [1500, 1930, 3100, 'septic-1500,2000'],
    [2000, 2650, 4300, 'septic-1500,2000'],
    [2500, 3200, 4700, 'septic-2500,3000'],
    [3000, 3600, 5500, 'septic-2500,3000'],
    [5000, 6200, 9300, 'septic-5000'],
    [6000, 6800, 9800, 'septic-6000'],
    [8000, 8700, 12300, 'septic-8000'],
    [10000, 10900, 18300, 'septic-10000'],
    [15000, 18200, 28300, 'septic-15000'],
  ],
  [
    [500, 4500, 1999, 'Grp-500'],
    [1050, 7000, 3999, 'Grp-1050,2100'],
    [2100, 9000, 5499, 'Grp-1050,2100'],
    [3200, 14500, 7999, 'Grp-3200'],
  ],
];

const types = ['Fiber Water Tank', 'Plastic Water Tank', 'Septic Tank', 'GRP Panel Water Tank'];
const application = [
  'Consider this capacity for a UAE home, commercial building, or project site after checking water demand, available space, and delivery access.',
  'For UAE residential, commercial, or project use, compare this capacity with daily demand and the space available for the tank and its connections.',
  'When planning a UAE wastewater installation, confirm the required capacity, site access, and proposed installation location with your project team.',
  'Individual panels can be brought to the installation location for assembly. Confirm the required footprint, access, and configuration with our team.',
];

const products = categories.flatMap((category, index) => inventory[index].map(([capacity, first, second, image, type = types[index]]) => {
  const id = category.id + '-' + capacity;
  const slug = id + '-gallon';
  const name = capacity + ' Gallon ' + type;
  const pricingType = index === 3 ? 'discount' : 'range';
  return {
    id, slug, category: category.id, name, capacity, pricingType,
    minPrice: pricingType === 'range' ? first : null,
    maxPrice: pricingType === 'range' ? second : null,
    originalPrice: pricingType === 'discount' ? first : null,
    discountedPrice: pricingType === 'discount' ? second : null,
    newPrice: null,
    usedPrice: null,
    image: image + '.png',
    description: `The ${name} offers a ${capacity.toLocaleString('en-US')}-gallon capacity. ${application[index]}`,
    title: name + ' | AL Bassmar Water Tanks',
    metaDescription: `Explore the ${name} in the UAE. See listed pricing, select a condition, and confirm availability and delivery on WhatsApp.`,
  };
}));

module.exports = { categories, products };
