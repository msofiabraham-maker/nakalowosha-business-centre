// NAKALOWOSHA Ecommerce App

// Products Data
let products = [
    {
        image: 'images/products/IMG-20251009-WA0010.jpg',
        name: 'Mosquito Net',
        description: 'Protective mosquito net canopy offering comfortable and safe sleeping protection.',
        price: 'K370 000.00',
        promotion: '47%',
        sizes: ['Single', 'Double', 'Queen', 'King'],
        keywords: ['bed net', 'bedroom', 'canopy', 'mosquito', 'net', 'protection']
    },
    {
        image: 'images/products/IMG-20251009-WA0012.jpg',
        name: 'Mosquito Net',
        description: 'Protective mosquito net canopy offering comfortable and safe sleeping protection.',
        price: 'K370 000.00',
        promotion: '47%',
        sizes: ['Single', 'Double', 'Queen', 'King'],
        keywords: ['bed net', 'bedroom', 'canopy', 'mosquito', 'net', 'protection']
    },
    {
        image: 'images/products/IMG-20251010-WA0014.jpg',
        name: 'Vacuum Flask / Thermos',
        description: 'High-quality vacuum flask / thermos designed for durability, convenience, and everyday use.',
        price: 'K75 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['flask', 'thermos', 'vacuum']
    },
    {
        image: 'images/products/IMG-20251017-WA0020.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.00/3 Pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG-20251030-WA0023.jpg',
        name: 'Sofa & Chair Stretch Covers',
        description: 'High-quality sofa & chair stretch covers designed for durability, convenience, and everyday use.',
        price: 'K270 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['chair', 'covers', 'sofa', 'stretch']
    },
    {
        image: 'images/products/IMG-20251030-WA0025.jpg',
        name: 'Stretch Sofa Cover',
        description: 'High-quality jacquard sofa cover designed for durability, convenience, and everyday use.',
        price: 'K270 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cover', 'jacquard', 'sofa']
    },
    {
        image: 'images/products/IMG-20251107-WA0079.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251107-WA0080.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251107-WA0081.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251107-WA0082.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251107-WA0083.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251107-WA0084.jpg',
        name: 'Jean Trouser',
        description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trouser', 'trousers']
    },
    {
        image: 'images/products/IMG-20251112-WA0018.jpg',
        name: 'Modern Geometric Area Rug',
        description: 'Soft modern geometric area rug designed to add comfort and beauty to living spaces.',
        price: 'K70 000.00',
        promotion: '47%',
        sizes: ['120x160cm', '160x230cm', '200x300cm'],
        keywords: ['area', 'carpet', 'floor mat', 'geometric', 'home decor', 'modern', 'rug']
    },
    {
        image: 'images/products/IMG-20251112-WA0019.jpg',
        name: 'Modern Geometric Area Rug',
        description: 'Soft modern geometric area rug designed to add comfort and beauty to living spaces.',
        price: 'K70 000.00',
        promotion: '47%',
        sizes: ['120x160cm', '160x230cm', '200x300cm'],
        keywords: ['area', 'carpet', 'floor mat', 'geometric', 'home decor', 'modern', 'rug']
    },
    {
        image: 'images/products/IMG-20251112-WA0021.jpg',
        name: 'Modern Geometric Area Rug',
        description: 'Soft modern geometric area rug designed to add comfort and beauty to living spaces.',
        price: 'K70 000.00',
        promotion: '47%',
        sizes: ['120x160cm', '160x230cm', '200x300cm'],
        keywords: ['area', 'carpet', 'floor mat', 'geometric', 'home decor', 'modern', 'rug']
    },
    {
        image: 'images/products/IMG-20251112-WA0022.jpg',
        name: 'Modern Geometric Area Rug',
        description: 'Soft modern geometric area rug designed to add comfort and beauty to living spaces.',
        price: 'K70 000.00',
        promotion: '47%',
        sizes: ['120x160cm', '160x230cm', '200x300cm'],
        keywords: ['area', 'carpet', 'floor mat', 'geometric', 'home decor', 'modern', 'rug']
    },
    {
        image: 'images/products/IMG-20251207-WA0025.jpg',
        name: 'Electric Kettle',
        description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
        price: 'K80 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['boiler', 'electric', 'kettle', 'kitchen appliance']
    },
    {
        image: 'images/products/IMG-20251207-WA0027.jpg',
        name: 'Electric Kettle',
        description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
        price: 'K80 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['boiler', 'electric', 'kettle', 'kitchen appliance']
    },
    {
        image: 'images/products/IMG-20251207-WA0028.jpg',
        name: 'Electric Kettle',
        description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
        price: 'K80 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['boiler', 'electric', 'kettle', 'kitchen appliance']
    },
    {
        image: 'images/products/IMG-20251207-WA0030.jpg',
        name: 'Electric Kettle',
        description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
        price: 'K80 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['boiler', 'electric', 'kettle', 'kitchen appliance']
    },
    {
        image: 'images/products/IMG-20251212-WA0013.jpg',
        name: 'Floral Dinnerware Set',
        description: 'High-quality floral dinnerware set designed for durability, convenience, and everyday use.',
        price: 'K250 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['dinnerware', 'floral', 'set']
    },
    {
        image: 'images/products/IMG-20260110-WA0001.jpg',
        name: 'Metal Mesh Basket Storage Cart.',
        description: 'High-quality metal mesh basket storage cart. designed for durability, convenience, and everyday use.',
        price: 'K275 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['basket', 'cart.', 'mesh', 'metal', 'storage']
    },
    {
        image: 'images/products/IMG-20260110-WA0002.jpg',
        name: 'Metal Mesh Basket Storage Cart.',
        description: 'High-quality metal mesh basket storage cart. designed for durability, convenience, and everyday use.',
        price: 'K275 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['basket', 'cart.', 'mesh', 'metal', 'storage']
    },
    {
        image: 'images/products/IMG-20260110-WA0003.jpg',
        name: 'Serving Tray',
        description: 'High-quality serving tray designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['serving', 'tray']
    },
    {
        image: 'images/products/IMG-20260110-WA0004.jpg',
        name: 'Serving Tray',
        description: 'High-quality serving tray designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['serving', 'tray']
    },
    {
        image: 'images/products/IMG-20260110-WA0008.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0009.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0010.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0011.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0012.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0015.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0016.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0018.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260110-WA0019.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00/Dozen',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260119-WA0029.jpg',
        name: 'Pots Set',
        description: 'High-quality pots set designed for durability, convenience, and everyday use.',
        price: 'K200 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['pots', 'set']
    },
    {
        image: 'images/products/IMG-20260122-WA0005.jpg',
        name: 'Plates',
        description: 'High-quality plates designed for durability, convenience, and everyday use.',
        price: 'K75 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['plates']
    },
    {
        image: 'images/products/IMG-20260122-WA0007.jpg',
        name: 'Vacuum Flask / Thermos',
        description: 'High-quality vacuum flask / thermos designed for durability, convenience, and everyday use.',
        price: 'K75 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['flask', 'thermos', 'vacuum']
    },
    {
        image: 'images/products/IMG-20260126-WA0001.jpg',
        name: 'Multi-Function Juice Extractor (SOKANY Juicer)',
        description: 'High-quality multi-function juice extractor (sokany juicer) designed for durability, convenience, and everyday use.',
        price: 'K230 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(sokany', 'extractor', 'juice', 'juicer)', 'multi-function']
    },
    {
        image: 'images/products/IMG-20260126-WA0003.jpg',
        name: 'Rice Cooker',
        description: 'High-quality rice cooker designed for durability, convenience, and everyday use.',
        price: 'K175 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cooker', 'rice']
    },
    {
        image: 'images/products/IMG-20260126-WA0005.jpg',
        name: 'Vyombo Pro Pots Set',
        description: 'High-quality vyombo pro pots set designed for durability, convenience, and everyday use.',
        price: '250 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['pots', 'pro', 'set', 'vyombo']
    },
    {
        image: 'images/products/IMG-20260129-WA0020.jpg',
        name: 'Metal Dish Rack',
        description: 'High-quality metal dish rack designed for durability, convenience, and everyday use.',
        price: 'K175 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['dish', 'metal', 'rack']
    },
    {
        image: 'images/products/IMG-20260129-WA0023.jpg',
        name: 'Digital Air Fryer',
        description: 'High-quality digital air fryer designed for durability, convenience, and everyday use.',
        price: 'K290 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['air', 'digital', 'fryer']
    },
    {
        image: 'images/products/IMG-20260203-WA0002.jpg',
        name: 'Coffee/Tea Thermos (Vacuum Flask)',
        description: 'High-quality coffee/tea thermos (vacuum flask) designed for durability, convenience, and everyday use.',
        price: 'K75 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(vacuum', 'coffee', 'flask)', 'tea', 'thermos']
    },
    {
        image: 'images/products/IMG-20260205-WA0009.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0010.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years ',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0011.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0012.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0013.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0014.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years ',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0015.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years ',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0016.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0017.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years ',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0018.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years ',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260205-WA0021.jpg',
        name: 'Kids Jersey Set (16 Pieces) from 6 to 15 Years',
        description: 'High-quality jersey set (16 pieces) designed for durability, convenience, and everyday use.',
        price: 'K475 000.00/16  pieces',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(16', 'jersey', 'pieces)', 'set']
    },
    {
        image: 'images/products/IMG-20260218-WA0027.jpg',
        name: 'Baby Walker',
        description: 'High-quality baby walker designed for durability, convenience, and everyday use.',
        price: 'K130 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['baby', 'walker']
    },
    {
        image: 'images/products/IMG-20260218-WA0029.jpg',
        name: 'Baby Walker',
        description: 'High-quality baby walker designed for durability, convenience, and everyday use.',
        price: 'K130 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['baby', 'walker']
    },
    {
        image: 'images/products/IMG-20260218-WA0035.jpg',
        name: 'Baby Diaper Bags',
        description: 'High-quality baby diaper bags designed for durability, convenience, and everyday use.',
        price: 'K40 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['baby', 'bags', 'diaper']
    },
    {
        image: 'images/products/IMG-20260218-WA0043.jpg',
        name: 'Children Bicycles',
        description: 'High-quality children bicycles designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycles', 'children']
    },
    {
        image: 'images/products/IMG-20260218-WA0045.jpg',
        name: 'Children Bicycles',
        description: 'High-quality children bicycles designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycles', 'children']
    },
    {
        image: 'images/products/IMG-20260218-WA0049.jpg',
        name: 'Children Bicycles',
        description: 'High-quality children bicycles designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycles', 'children']
    },
    {
        image: 'images/products/IMG-20260218-WA0052.jpg',
        name: 'Children Bicycles',
        description: 'High-quality children bicycles designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycles', 'children']
    },
    {
        image: 'images/products/IMG-20260218-WA0054.jpg',
        name: 'Children Bicycles',
        description: 'High-quality children bicycles designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycles', 'children']
    },
    {
        image: 'images/products/IMG-20260218-WA0057.jpg',
        name: 'Children Tricycle',
        description: 'High-quality children tricycle designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['children', 'tricycle']
    },
    {
        image: 'images/products/IMG-20260218-WA0058.jpg',
        name: 'Children Tricycle',
        description: 'High-quality children tricycle designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['children', 'tricycle']
    },
    {
        image: 'images/products/IMG-20260219-WA0003.jpg',
        name: 'Children Bicycle',
        description: 'High-quality children bicycle designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycle', 'children']
    },
    {
        image: 'images/products/IMG-20260219-WA0004.jpg',
        name: 'Children Bicycle',
        description: 'High-quality children bicycle designed for durability, convenience, and everyday use.',
        price: 'K475 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['bicycle', 'children']
    },
    {
        image: 'images/products/IMG-20260220-WA0014.jpg',
        name: 'Plush Burgundy Blanket',
        description: 'High-quality plush burgundy blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'burgundy', 'plush']
    },
    {
        image: 'images/products/IMG-20260220-WA0015.jpg',
        name: 'Plush Burgundy Blanket',
        description: 'High-quality plush burgundy blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'burgundy', 'plush']
    },
    {
        image: 'images/products/IMG-20260220-WA0016.jpg',
        name: 'Plush Burgundy Blanket',
        description: 'High-quality plush burgundy blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'burgundy', 'plush']
    },
    {
        image: 'images/products/IMG-20260220-WA0017.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: 'K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0018.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0019.jpg',
        name: 'Soft Velvet Throw Blanket',
        description: 'High-quality soft velvet throw blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'soft', 'throw', 'velvet']
    },
    {
        image: 'images/products/IMG-20260220-WA0020.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0021.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0021.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0022.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0023.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0026.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0027.jpg',
        name: 'Soft Velvet Throw Blanket',
        description: 'High-quality soft velvet throw blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'soft', 'throw', 'velvet']
    },
    {
        image: 'images/products/IMG-20260220-WA0028.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260220-WA0029.jpg',
        name: 'Soft Velvet Throw Blanket',
        description: 'High-quality soft velvet throw blanket designed for durability, convenience, and everyday use.',
        price: 'K50 000 .00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['blanket', 'soft', 'throw', 'velvet']
    },
    {
        image: 'images/products/IMG-20260312-WA0079.jpg',
        name: 'Descent Suits',
        description: 'High-quality descent suits designed for durability, convenience, and everyday use.',
        price: 'K370 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['descent', 'suits']
    },
    {
        image: 'images/products/IMG-20260312-WA0084.jpg',
        name: 'Descent Suits',
        description: 'High-quality descent suits designed for durability, convenience, and everyday use.',
        price: 'K370 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['descent', 'suits']
    },
    {
        image: 'images/products/IMG - 20260315 - WA0025.jpg',
        name: 'Women Flat Shoes',
        description: 'High-quality women flat shoes designed for durability, convenience, and everyday use.',
        price: 'K20 000.00',
        promotion: '47%',
        sizes: ['36', '37', '38', '39', '40', '41'],
        keywords: ['flat', 'shoes', 'women']
    },
    {
        image: 'images/products/IMG-20260318-WA0029.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260318-WA0030.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260318-WA0031.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260318-WA0032.jpg',
        name: 'Tablecloths/Cushions/Wall Hangings',
        description: 'High-quality tablecloths/cushions/wall hangings designed for durability, convenience, and everyday use.',
        price: ': K10 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cushions', 'hangings', 'tablecloths', 'wall']
    },
    {
        image: 'images/products/IMG-20260331-WA0013.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG-20260331-WA0014.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG-20260331-WA0015.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG-20260331-WA0016.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG - 20260331 - WA0017.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG-20260331-WA0018.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG - 20260331 - WA0019.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG-20260331-WA0020.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG - 20260331 - WA0021.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG - 20260331 - WA0022.jpg',
        name: 'Jean Trousers',
        description: 'High-quality jean trousers designed for durability, convenience, and everyday use.',
        price: 'K55 000.00',
        promotion: '47%',
        sizes: ['28', '30', '32', '34', '36', '38'],
        keywords: ['denim', 'fashion', 'jean', 'trousers']
    },
    {
        image: 'images/products/IMG - 20260408 - WA0077.jpg',
        name: 'Metal Dish Rack',
        description: 'High-quality metal dish rack designed for durability, convenience, and everyday use.',
        price: '',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['dish', 'metal', 'rack']
    },
    {
        image: 'images/products/IMG - 20260409 - WA0004.jpg',
        name: 'Double Tank Electric Deep Fryer',
        description: 'High-quality double tank electric deep fryer designed for durability, convenience, and everyday use.',
        price: 'K360 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['deep', 'double', 'electric', 'fryer', 'tank']
    },
    {
        image: 'images/products/IMG - 20260409 - WA0005.jpg',
        name: 'Deep Fryer',
        description: 'High-quality deep fryer designed for durability, convenience, and everyday use.',
        price: 'K190 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['deep', 'fryer']
    },
    {
        image: 'images/products/IMG - 20260409 - WA0008.jpg',
        name: 'Crystal Glass Tumbler',
        description: 'High-quality crystal glass tumbler designed for durability, convenience, and everyday use.',
        price: 'K20 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['crystal', 'glass', 'tumbler']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0000.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0001.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0002.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0003.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0004.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0005.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0006.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0007.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0009.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0010.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0011.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0012.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0014.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0016.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0017.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0018.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0019.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0020.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260425 - WA0021.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0014.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0015.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0016.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0018.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0019.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0020.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0021.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0022.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0023.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0025.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260428 - WA0026.jpg',
        name: 'Decorative Curtains',
        description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
        price: 'K220 000.O0/ 3 pieces',
        promotion: '47%',
        sizes: ['5x7ft', '7x7ft', '9x9ft', 'Custom sizes'],
        keywords: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains']
    },
    {
        image: 'images/products/IMG - 20260430 - WA0037.jpg',
        name: 'Descent Suits',
        description: 'High-quality descent suits designed for durability, convenience, and everyday use.',
        price: 'K370 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['descent', 'suits']
    },
    {
        image: 'images/products/IMG - 20260501 - WA0011.jpg',
        name: 'Food Warmer (Thermos Containers) LUNCH BOXES',
        description: 'High-quality food warmer (thermos containers) designed for durability, convenience, and everyday use.',
        price: 'k30 000.00 Each',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(thermos', 'containers)', 'food', 'warmer']
    },
    {
        image: 'images/products/IMG-20260501-WA0012.jpg',
        name: 'Dinnerware Set',
        description: 'High-quality dinnerware set designed for durability, convenience, and everyday use.',
        price: 'K280 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['dinnerware', 'set']
    },
    {
        image: 'images/products/IMG-20260501-WA0013.jpg',
        name: 'Lunch Box (Thermos Containers)',
        description: 'High-quality lunch box (thermos containers) designed for durability, convenience, and everyday use.',
        price: 'K170 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(thermos', 'box', 'containers)', 'lunch']
    },
    {
        image: 'images/products/IMG - 20260503 - WA0002.jpg',
        name: 'Electric Kettle',
        description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
        price: 'K80 000',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['boiler', 'electric', 'kettle', 'kitchen appliance']
    },
    {
        image: 'images/products/IMG-20260506-WA0008.jpg',
        name: 'Chrome Wire Dish Rack',
        description: 'High-quality chrome wire dish rack designed for durability, convenience, and everyday use.',
        price: 'K85 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['chrome', 'dish', 'rack', 'wire']
    },
    {
        image: 'images/products/IMG-20260506-WA0009.jpg',
        name: 'Stainless Steel Food Carrier (3 Piece Set)',
        description: 'High-quality stainless steel food carrier (3 piece set) designed for durability, convenience, and everyday use.',
        price: 'K150 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(3', 'carrier', 'food', 'piece', 'set)', 'stainless', 'steel']
    },
    {
        image: 'images/products/IMG-20260506-WA0010.jpg',
        name: 'Cooking Pots Set',
        description: 'High-quality cooking pots set designed for durability, convenience, and everyday use.',
        price: 'K200 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['cooking', 'pots', 'set']
    },
    {
        image: 'images/products/IMG-20260506-WA0011.jpg',
        name: 'Food Warmer Set',
        description: 'High-quality food warmer set designed for durability, convenience, and everyday use.',
        price: 'K190 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['food', 'set', 'warmer']
    },
    {
        image: 'images/products/IMG-20260506-WA0012.jpg',
        name: 'Food Warmer (Thermos Containers)',
        description: 'High-quality food warmer (thermos containers) designed for durability, convenience, and everyday use.',
        price: 'k30 000.00 Each',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['(thermos', 'containers)', 'food', 'warmer']
    },
    {
        image: 'images/products/IMG-20260506-WA0013.jpg',
        name: 'Serving Tray',
        description: 'High-quality serving tray designed for durability, convenience, and everyday use.',
        price: 'k50 000.00',
        promotion: '47%',
        sizes: ['Standard size'],
        keywords: ['serving', 'tray']
    }
];

// Load products from localStorage if available
const storedProducts = localStorage.getItem('nakalowosha_products');
if (storedProducts) {
    products = JSON.parse(storedProducts);
}

// Cart
let cart = JSON.parse(localStorage.getItem('nakalowosha_cart')) || [];

// Current product for details
let currentProduct = null;

// DOM Elements
const sections = document.querySelectorAll('.section');
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const categoryBtns = document.querySelectorAll('.category-btn');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartCount();
    setupEventListeners();
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
    }, 3000);
});

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    document.addEventListener('click', handleNavigation);

    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('input', handleSearch);

    // Categories
    categoryBtns.forEach(btn => btn.addEventListener('click', handleCategoryFilter));

    // Mobile menu
    menuToggle.addEventListener('click', toggleMobileMenu);

    // Product actions (using event delegation)
    productGrid.addEventListener('click', handleProductAction);

    // Product details
    document.getElementById('qty-minus').addEventListener('click', () => updateQuantity(-1));
    document.getElementById('qty-plus').addEventListener('click', () => updateQuantity(1));
    document.getElementById('details-add-cart').addEventListener('click', addToCartFromDetails);
    document.getElementById('details-buy-now').addEventListener('click', buyNowFromDetails);

    // Cart
    document.getElementById('cart-btn').addEventListener('click', () => showSection('cart-section'));
    document.addEventListener('click', handleCartAction);
    document.getElementById('buy-all').addEventListener('click', buyAll);

    // Checkout
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', selectPaymentMethod);
    });
    document.getElementById('courier-select').addEventListener('change', handleCourierChange);
    document.getElementById('continue-to-details').addEventListener('click', continueToPaymentDetails);
    document.getElementById('confirm-payment').addEventListener('click', confirmPayment);

    // Admin
    document.addEventListener('keydown', handleAdminShortcut);
    document.getElementById('admin-login-btn').addEventListener('click', adminLogin);
    document.getElementById('product-form').addEventListener('submit', addProduct);
}

// Navigation
function handleNavigation(e) {
    if (e.target.matches('[data-section]')) {
        e.preventDefault();
        const sectionId = e.target.getAttribute('data-section') + '-section';
        if (sectionId === 'home-section') {
            resetHomeView();
        }
        showSection(sectionId);
    }
    if (e.target.matches('.back-btn')) {
        resetHomeView();
        showSection('home-section');
    }
}

function showSection(sectionId) {
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    if (sectionId === 'checkout-section') {
        resetCheckoutView();
    }
    window.scrollTo(0, 0);
}

function resetHomeView() {
    searchInput.value = '';
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.category-btn[data-category="all"]').classList.add('active');
    renderProducts(products);
}

function resetCheckoutView() {
    selectedPayment = null;
    document.querySelectorAll('.payment-option').forEach(option => option.classList.remove('selected'));
    const paymentDetails = document.getElementById('payment-details');
    paymentDetails.classList.add('hidden');
    document.getElementById('selected-payment-text').textContent = 'Choose a payment method to continue.';
}

// Render Products
function renderProducts(productList) {
    productGrid.innerHTML = '';
    productList.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.index = index;
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div>
                    <span class="product-price">${product.price}</span>
                    <span class="product-promotion">${product.promotion}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-secondary view-details">View Details</button>
                    <button class="btn-primary add-to-cart">Add to Cart</button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Handle Product Actions
function handleProductAction(e) {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const index = parseInt(card.dataset.index);
    const product = products[index];

    if (e.target.classList.contains('view-details')) {
        showProductDetails(product);
    } else if (e.target.classList.contains('add-to-cart')) {
        addToCart(product);
    }
}

// Show Product Details
function showProductDetails(product) {
    currentProduct = product;
    document.getElementById('details-image').src = product.image;
    document.getElementById('details-name').textContent = product.name;
    document.getElementById('details-description').textContent = product.description;
    document.getElementById('details-price').textContent = product.price;
    document.getElementById('details-promotion').textContent = product.promotion;

    const sizeSelect = document.getElementById('size-select');
    sizeSelect.innerHTML = '';
    product.sizes.forEach(size => {
        const option = document.createElement('option');
        option.value = size;
        option.textContent = size;
        sizeSelect.appendChild(option);
    });
    
    // Add "Other" option
    const otherOption = document.createElement('option');
    otherOption.value = 'other';
    otherOption.textContent = 'Other (Specify Size)';
    sizeSelect.appendChild(otherOption);
    
    // Add change listener to show/hide custom input
    sizeSelect.addEventListener('change', function() {
        const customInput = document.getElementById('custom-size-input');
        if (this.value === 'other') {
            customInput.style.display = 'block';
            customInput.focus();
        } else {
            customInput.style.display = 'none';
            customInput.value = '';
        }
    });

    document.getElementById('qty-value').textContent = '1';
    showSection('product-details-section');
}

// Update Quantity
function updateQuantity(change) {
    const qtyElement = document.getElementById('qty-value');
    let qty = parseInt(qtyElement.textContent) + change;
    if (qty < 1) qty = 1;
    qtyElement.textContent = qty;
}

// Add to Cart from Details
function addToCartFromDetails() {
    let size = document.getElementById('size-select').value;
    const customInput = document.getElementById('custom-size-input');
    
    if (size === 'other') {
        size = customInput.value.trim();
        if (!size) {
            alert('Please specify a size');
            customInput.focus();
            return;
        }
    }
    
    const qty = parseInt(document.getElementById('qty-value').textContent);
    addToCart(currentProduct, size, qty);
    alert('Added to cart!');
}

// Buy Now from Details
function buyNowFromDetails() {
    let size = document.getElementById('size-select').value;
    const customInput = document.getElementById('custom-size-input');
    
    if (size === 'other') {
        size = customInput.value.trim();
        if (!size) {
            alert('Please specify a size');
            customInput.focus();
            return;
        }
    }
    
    const qty = parseInt(document.getElementById('qty-value').textContent);
    cart = [{ ...currentProduct, selectedSize: size, quantity: qty }];
    localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
    updateCartCount();
    showSection('checkout-section');
}

// Add to Cart
function addToCart(product, size = null, qty = 1) {
    const existingItem = cart.find(item => item.name === product.name && item.selectedSize === size);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, selectedSize: size, quantity: qty });
    }
    localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
    updateCartCount();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show Cart
function showCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = parseFloat(item.price.replace(/[^\d.]/g, '')) * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Size: ${item.selectedSize || 'N/A'}</p>
                <p>Price: ${item.price}</p>
                <div class="cart-quantity">
                    <button class="qty-minus" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-plus" data-index="${index}">+</button>
                </div>
                <p>Total: K${itemTotal.toLocaleString()}</p>
                <button class="btn-secondary buy-now" data-index="${index}">Buy Now</button>
                <button class="btn-primary remove-item" data-index="${index}">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    document.getElementById('cart-total').textContent = total.toLocaleString();
}

// Handle Cart Actions
function handleCartAction(e) {
    const index = e.target.dataset.index;
    if (!index) return;

    if (e.target.classList.contains('qty-minus')) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
            localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
            updateCartCount();
            showCart();
        }
    } else if (e.target.classList.contains('qty-plus')) {
        cart[index].quantity++;
        localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
        updateCartCount();
        showCart();
    } else if (e.target.classList.contains('buy-now')) {
        const item = cart[index];
        cart = [item];
        localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
        updateCartCount();
        showSection('checkout-section');
    } else if (e.target.classList.contains('remove-item')) {
        cart.splice(index, 1);
        localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
        updateCartCount();
        showCart();
    }
}

// Buy All
function buyAll() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    showSection('checkout-section');
}

// Checkout
let selectedPayment = null;

function selectPaymentMethod(e) {
    document.querySelectorAll('.payment-option').forEach(option => option.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    selectedPayment = e.currentTarget.dataset.method;
    const paymentText = document.getElementById('selected-payment-text');
    paymentText.textContent = `Selected: ${e.currentTarget.querySelector('strong').textContent}. Click continue to enter payment details.`;
}

function continueToPaymentDetails() {
    if (!selectedPayment) {
        alert('Please select a payment method before continuing.');
        return;
    }
    const paymentDetails = document.getElementById('payment-details');
    paymentDetails.classList.remove('hidden');
    const selectedName = document.querySelector('.payment-option.selected strong').textContent;
    document.getElementById('selected-payment-text').textContent = `You selected ${selectedName}. Paste transaction details below to confirm your payment.`;
    window.scrollTo(0, document.getElementById('payment-details').offsetTop - 20);
}

function handleCourierChange() {
    const courier = document.getElementById('courier-select').value;
    const customInput = document.getElementById('custom-courier');
    if (courier === 'others') {
        customInput.style.display = 'block';
        customInput.required = true;
    } else {
        customInput.style.display = 'none';
        customInput.required = false;
    }
}

function confirmPayment() {
    if (!selectedPayment) {
        alert('Please select a payment method.');
        return;
    }

    const transactionId = document.getElementById('transaction-id').value;
    const accountName = document.getElementById('account-name').value;
    const address = document.getElementById('delivery-address').value;
    const phone = document.getElementById('phone-number').value;
    const courier = document.getElementById('courier-select').value;
    const customCourier = document.getElementById('custom-courier').value;

    if (!transactionId || !accountName || !address || !phone || !courier) {
        alert('Please fill in all required fields.');
        return;
    }

    const finalCourier = courier === 'others' ? customCourier : courier;

    const productNames = cart.map(item => `${item.name} (${item.quantity})`).join(', ');
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const message = `Hello NAKALOWOSHA, I have completed payment.

Ordered: ${productNames}

Address: ${address}

Phone Number: ${phone}

Account Name Used For Payment: ${accountName}

Transaction ID: ${transactionId}

Quantity: ${totalQuantity}

Courier: ${finalCourier}`;

    const whatsappUrl = `https://wa.me/265882294817?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Clear cart after successful order
    cart = [];
    localStorage.setItem('nakalowosha_cart', JSON.stringify(cart));
    updateCartCount();
    showSection('home-section');
}

// Search
function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.keywords.some(keyword => keyword.toLowerCase().includes(query))
    );
    renderProducts(filteredProducts);
}

// Category Filter
function handleCategoryFilter(e) {
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const category = e.target.dataset.category;
    let filteredProducts = products;

    if (category !== 'all') {
        const categoryKeywords = {
            kitchen: ['kettle', 'cooker', 'flask', 'thermos', 'fryer', 'dish', 'rack', 'tray', 'pots', 'set', 'juicer', 'rice'],
            fashion: ['jean', 'trouser', 'flat', 'shoes', 'jersey', 'suit', 'bicycle', 'tricycle'],
            household: ['net', 'curtains', 'covers', 'blanket', 'rug', 'basket', 'cart', 'storage', 'walker', 'diaper', 'bicycle', 'tricycle'],
            sports: ['jersey', 'bicycle', 'tricycle'],
            others: []
        };

        filteredProducts = products.filter(product =>
            categoryKeywords[category].some(keyword =>
                product.keywords.some(pKeyword => pKeyword.toLowerCase().includes(keyword.toLowerCase()))
            )
        );
    }

    renderProducts(filteredProducts);
}

// Mobile Menu
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
}

// Admin
function handleAdminShortcut(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        showSection('admin-section');
    }
}

function adminLogin() {
    const password = document.getElementById('admin-password').value;
    if (password === 'Nakalowosha@2026') {
        document.querySelector('.admin-login').style.display = 'none';
        document.querySelector('.admin-panel').style.display = 'block';
    } else {
        alert('Incorrect password!');
    }
}

function addProduct(e) {
    e.preventDefault();

    const imageFile = document.getElementById('product-image').files[0];
    const name = document.getElementById('product-name').value;
    const description = document.getElementById('product-description').value;
    const price = document.getElementById('product-price').value;
    const sizes = document.getElementById('product-sizes').value.split(',').map(s => s.trim());
    const promotion = document.getElementById('product-promotion').value;
    const keywords = document.getElementById('product-keywords').value.split(',').map(k => k.trim());

    if (!imageFile) {
        alert('Please select an image.');
        return;
    }

    // Simulate image upload (in real app, upload to server)
    const imageUrl = URL.createObjectURL(imageFile);

    const newProduct = {
        image: imageUrl,
        name,
        description,
        price,
        promotion,
        sizes,
        keywords
    };

    products.push(newProduct);
    localStorage.setItem('nakalowosha_products', JSON.stringify(products));
    renderProducts(products);

    // Reset form
    e.target.reset();
    alert('Product added successfully!');
}

// Show cart when cart button is clicked
cartBtn.addEventListener('click', () => {
    showCart();
    showSection('cart-section');
});