export const categories = [
  {
    id: 'grains',
    icon: 'Wheat',
    image: '/images/editorial/editorial-harvest.jpg',
    name: {
      en: 'Grains & Rice',
      hi: 'अनाज और चावल',
      mr: 'धान्य व तांदूळ',
    },
    short: {
      en: 'Staple cereals and premium rice varieties',
      hi: 'मुख्य अनाज और प्रीमियम चावल किस्में',
      mr: 'मुख्य धान्य व प्रिमियम तांदूळ जाती',
    },
  },
  {
    id: 'pulses',
    icon: 'Sprout',
    image: '/images/products/green-gram.jpg',
    name: {
      en: 'Pulses & Legumes',
      hi: 'दालें और फलियाँ',
      mr: 'कडधान्ये व शेंगा',
    },
    short: {
      en: 'Protein-rich dals and export-grade beans',
      hi: 'प्रोटीनयुक्त दालें और निर्यात-ग्रेड बीन्स',
      mr: 'प्रथिनयुक्त कडधान्ये व निर्यात-ग्रेड बीन्स',
    },
  },
  {
    id: 'spices',
    icon: 'Flame',
    image: '/images/products/turmeric.jpg',
    name: {
      en: 'Spices & Condiments',
      hi: 'मसाले और मसाला सामग्री',
      mr: 'मसाले व मसाला पदार्थ',
    },
    short: {
      en: 'Aromatic Indian spices with rich heritage',
      hi: 'समृद्ध परंपरा वाले सुगंधित भारतीय मसाले',
      mr: 'समृद्ध परंपरेचे सुगंधित भारतीय मसाले',
    },
  },
  {
    id: 'fresh-fruits',
    icon: 'Apple',
    image: '/images/products/fresh-mangoes.jpg',
    name: {
      en: 'Fresh Fruits',
      hi: 'ताज़े फल',
      mr: 'ताजी फळे',
    },
    short: {
      en: 'Orchard-fresh tropical and seasonal fruits',
      hi: 'बाग़ से ताज़े उष्णकटिबंधी और मौसमी फल',
      mr: 'बागेतून ताजी उष्णकटिबंधीय व हंगामी फळे',
    },
  },
  {
    id: 'fresh-vegetables',
    icon: 'Carrot',
    image: '/images/products/fresh-onions.jpg',
    name: {
      en: 'Fresh Vegetables',
      hi: 'ताज़ी सब्ज़ियाँ',
      mr: 'ताज्या भाज्या',
    },
    short: {
      en: 'Farm-fresh vegetables for global markets',
      hi: 'वैश्विक बाज़ारों के लिए खेत से ताज़ी सब्ज़ियाँ',
      mr: 'जागतिक बाजारांसाठी शेतातून ताज्या भाज्या',
    },
  },
  {
    id: 'oilseeds-fibres',
    icon: 'Leaf',
    image: '/images/products/cotton.jpg',
    name: {
      en: 'Oilseeds & Fibres',
      hi: 'तिलहन और रेशे',
      mr: 'तेलबिया व तंतू',
    },
    short: {
      en: 'Industrial oilseeds, nuts and raw cotton',
      hi: 'औद्योगिक तिलहन, मेवे और कच्चा कपास',
      mr: 'औद्योगिक तेलबिया, बदाम व कच्चा कापूस',
    },
  },
]

export const getCategory = (id) => categories.find((c) => c.id === id)
