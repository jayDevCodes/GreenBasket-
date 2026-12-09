import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const products = [
  {
    id: 'honeycrisp-apples',
    name: 'Honeycrisp Apples',
    category: 'Fruits',
    price: 5.49,
    unit: 'bag',
    origin: 'Washington State',
    organic: true,
    rating: 4.9,
    stock: 26,
    emoji: '🍎',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=88',
    description: 'Crisp, juicy and naturally sweet Honeycrisp apples from certified organic orchards in Washington.'
  },
  {
    id: 'broccoli-crown',
    name: 'Broccoli Crown',
    category: 'Vegetables',
    price: 2.79,
    unit: 'each',
    origin: 'California',
    organic: true,
    rating: 4.8,
    stock: 18,
    emoji: '🥦',
    image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=700&q=88',
    description: 'Fresh green broccoli crowns, harvested at peak freshness from a family-run California farm.'
  },
  {
    id: 'red-onions',
    name: 'Red Onions',
    category: 'Vegetables',
    price: 4.99,
    unit: 'bag',
    origin: 'Oregon',
    organic: true,
    rating: 4.7,
    stock: 31,
    emoji: '🧅',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=88',
    description: 'Aromatic red onions with a mellow sweetness. A pantry staple grown without synthetic pesticides.'
  },
  {
    id: 'wild-blueberries',
    name: 'Wild Blueberries',
    category: 'Fruits',
    price: 6.99,
    unit: 'pint',
    origin: 'Oregon Harvest',
    organic: true,
    rating: 5.0,
    stock: 14,
    emoji: '🫐',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=700&q=88',
    description: 'Small-batch wild blueberries bursting with flavour, picked from organic Oregon fields.'
  },
  {
    id: 'baby-spinach',
    name: 'Baby Spinach',
    category: 'Vegetables',
    price: 3.89,
    unit: 'bunch',
    origin: 'Local farms',
    organic: true,
    rating: 4.8,
    stock: 21,
    emoji: '🥬',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=88',
    description: 'Tender baby spinach leaves washed and packed fresh for salads, smoothies and quick meals.'
  },
  {
    id: 'ripe-avocados',
    name: 'Ripe Avocados',
    category: 'Fruits',
    price: 4.49,
    unit: 'pair',
    origin: 'California',
    organic: true,
    rating: 4.9,
    stock: 16,
    emoji: '🥑',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=700&q=88',
    description: 'Creamy, ready-to-eat avocados selected for a smooth texture and rich taste.'
  },
  {
    id: 'carrot-bunch',
    name: 'Rainbow Carrots',
    category: 'Vegetables',
    price: 3.49,
    unit: 'bunch',
    origin: 'Oregon',
    organic: true,
    rating: 4.7,
    stock: 12,
    emoji: '🥕',
    image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=88',
    description: 'A colourful bunch of sweet, earthy carrots, freshly pulled from the soil.'
  },
  {
    id: 'strawberries',
    name: 'Field Strawberries',
    category: 'Fruits',
    price: 5.99,
    unit: 'box',
    origin: 'Local farms',
    organic: true,
    rating: 4.9,
    stock: 9,
    emoji: '🍓',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=88',
    description: 'Fragrant, ripe strawberries picked in the morning and delivered while fresh.'
  },
  {
    id: 'oat-milk',
    name: 'Organic Oat Milk',
    category: 'Pantry',
    price: 4.25,
    unit: 'carton',
    origin: 'Pacific Northwest',
    organic: true,
    rating: 4.6,
    stock: 24,
    emoji: '🥛',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=88',
    description: 'Smooth, creamy oat milk made with simple organic ingredients.'
  },
  {
    id: 'sourdough-loaf',
    name: 'Country Sourdough',
    category: 'Bakery',
    price: 7.50,
    unit: 'loaf',
    origin: 'Neighbourhood bakery',
    organic: false,
    rating: 4.9,
    stock: 7,
    emoji: '🍞',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=700&q=88',
    description: 'A slow-fermented artisan sourdough loaf baked fresh by our neighbourhood bakery.'
  }
];

const categories = [
  { id: 'All', label: 'All', icon: '🌿' },
  { id: 'Fruits', label: 'Fruits', icon: '🍎' },
  { id: 'Vegetables', label: 'Vegetables', icon: '🥦' },
  { id: 'Pantry', label: 'Pantry', icon: '🥛' },
  { id: 'Bakery', label: 'Bakery', icon: '🍞' }
];

const deals = [
  {
    id: 'fresh-produce-deal',
    title: '30% Off Fresh Produce',
    subtitle: 'A little goodness for your everyday.',
    discount: 30,
    code: 'FRESH30',
    category: 'Vegetables'
  }
];

const featuredProductIds = ['wild-blueberries', 'honeycrisp-apples', 'broccoli-crown'];
const cart = [];
const orders = [];
const sessions = new Map();

const safeUser = {
  name: 'Alex Jameson',
  email: 'alex@email.com',
  initials: 'AJ',
  address: 'Portland, Oregon'
};

function findProduct(id) {
  return products.find((product) => product.id === id);
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'GreenBasket API' });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (!password || String(password).length < 6) {
    return res.status(400).json({ message: 'Password must contain at least 6 characters.' });
  }

  const token = 'gb-demo-' + Date.now().toString(36);
  sessions.set(token, { email: String(email).trim(), createdAt: new Date().toISOString() });
  res.json({
    message: 'Welcome to GreenBasket.',
    token,
    user: { ...safeUser, email: String(email).trim() }
  });
});

app.get('/api/profile', (_req, res) => {
  res.json({ user: safeUser });
});

app.get('/api/categories', (_req, res) => {
  res.json({ categories });
});

app.get('/api/deals', (_req, res) => {
  res.json({ deals });
});

app.get('/api/products', (req, res) => {
  const search = String(req.query.search || '').trim().toLowerCase();
  const category = String(req.query.category || 'All');
  const organicOnly = req.query.organic === 'true';
  const sort = String(req.query.sort || 'featured');

  let result = products.filter((product) => {
    const categoryMatch = category === 'All' || product.category === category;
    const searchMatch = !search || [product.name, product.category, product.origin, product.description]
      .some((value) => value.toLowerCase().includes(search));
    const organicMatch = !organicOnly || product.organic;
    return categoryMatch && searchMatch && organicMatch;
  });

  if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
  if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

  res.json({ products: result, total: result.length });
});

app.get('/api/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  res.json({ product });
});

app.get('/api/featured', (_req, res) => {
  const featured = featuredProductIds.map(findProduct).filter(Boolean);
  res.json({ products: featured });
});

app.get('/api/cart', (_req, res) => {
  const items = cart.map((item) => ({ ...item, product: findProduct(item.productId) })).filter((item) => item.product);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
  res.json({
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: Number(subtotal.toFixed(2))
  });
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  const product = findProduct(productId);
  const amount = Number(quantity);

  if (!product) return res.status(404).json({ message: 'Product not found.' });
  if (!Number.isInteger(amount) || amount < 1 || amount > 20) {
    return res.status(400).json({ message: 'Quantity must be between 1 and 20.' });
  }

  const existing = cart.find((item) => item.productId === productId);
  const nextQuantity = (existing?.quantity || 0) + amount;
  if (nextQuantity > product.stock) {
    return res.status(409).json({ message: 'Not enough stock for that quantity.' });
  }
  if (existing) existing.quantity = nextQuantity;
  else cart.push({ productId, quantity: amount });

  res.status(201).json({ message: product.name + ' added to your basket.', cart });
});

app.patch('/api/cart/:productId', (req, res) => {
  const item = cart.find((entry) => entry.productId === req.params.productId);
  const product = findProduct(req.params.productId);
  const quantity = Number(req.body?.quantity);
  if (!item) return res.status(404).json({ message: 'Item not found in your basket.' });
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    return res.status(400).json({ message: 'Quantity must be between 1 and 20.' });
  }
  if (product && quantity > product.stock) return res.status(409).json({ message: 'Not enough stock available.' });
  item.quantity = quantity;
  res.json({ message: 'Basket updated.', cart });
});

app.delete('/api/cart/:productId', (req, res) => {
  const index = cart.findIndex((item) => item.productId === req.params.productId);
  if (index === -1) return res.status(404).json({ message: 'Item not found in your basket.' });
  cart.splice(index, 1);
  res.json({ message: 'Item removed from your basket.', cart });
});

app.post('/api/orders', (req, res) => {
  const { name, email, address } = req.body || {};
  if (!cart.length) return res.status(400).json({ message: 'Your basket is empty.' });
  if (!name || String(name).trim().length < 2) return res.status(400).json({ message: 'Please enter your name.' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (!address || String(address).trim().length < 6) return res.status(400).json({ message: 'Please enter a delivery address.' });

  const items = cart.map((item) => ({ ...item, product: findProduct(item.productId) }));
  const total = Number(items.reduce((sum, item) => sum + item.quantity * item.product.price, 0).toFixed(2));
  const order = {
    id: 'GB-' + Date.now().toString(36).toUpperCase(),
    name: String(name).trim(),
    email: String(email).trim(),
    address: String(address).trim(),
    items,
    total,
    status: 'Demo order received',
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  cart.splice(0, cart.length);
  res.status(201).json({ message: 'Your demo order has been received.', order });
});

app.get('/api/orders', (_req, res) => {
  res.json({ orders });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('GreenBasket is running at http://localhost:' + PORT);
});
