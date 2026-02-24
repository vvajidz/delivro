export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  popular?: boolean;
}

export interface Order {
  id: string;
  items: { item: MenuItem; quantity: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  customerName: string;
  phone: string;
  location: string;
  paymentMethod: string;
  createdAt: string;
}

export const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

export const menuItems: MenuItem[] = [
  { id: '1', name: 'Truffle Bruschetta', description: 'Crispy sourdough topped with truffle-infused mushroom duxelles and micro herbs', price: 14.99, category: 'Starters', image: '/images/food/truffle-bruschetta.jpg', rating: 4.8, popular: true },
  { id: '2', name: 'Wagyu Beef Tartare', description: 'Hand-cut wagyu beef with quail egg yolk, capers, and shallot vinaigrette', price: 22.99, category: 'Starters', image: '/images/food/wagyu-tartare.jpg', rating: 4.9 },
  { id: '3', name: 'Lobster Bisque', description: 'Velvety lobster soup with cognac cream and chive oil', price: 16.99, category: 'Starters', image: '/images/food/lobster-bisque.jpg', rating: 4.7 },
  { id: '4', name: 'Grilled Ribeye Steak', description: '12oz prime ribeye with truffle butter, roasted garlic, and seasonal vegetables', price: 45.99, category: 'Main Course', image: '/images/food/grilled-ribeye.jpg', rating: 4.9, popular: true },
  { id: '5', name: 'Pan-Seared Salmon', description: 'Atlantic salmon with lemon beurre blanc, asparagus, and fingerling potatoes', price: 34.99, category: 'Main Course', image: '/images/food/pan-seared-salmon.jpg', rating: 4.8 },
  { id: '6', name: 'Handmade Pappardelle', description: 'Fresh pasta with slow-braised short rib ragù and pecorino romano', price: 28.99, category: 'Main Course', image: '/images/food/pappardelle.jpg', rating: 4.7, popular: true },
  { id: '7', name: 'Duck Confit', description: 'Crispy duck leg with cherry gastrique, root vegetable purée', price: 38.99, category: 'Main Course', image: '/images/food/duck-confit.jpg', rating: 4.6 },
  { id: '8', name: 'Chocolate Lava Cake', description: 'Warm dark chocolate fondant with vanilla bean ice cream and gold leaf', price: 15.99, category: 'Desserts', image: '/images/food/chocolate-lava.jpg', rating: 4.9, popular: true },
  { id: '9', name: 'Crème Brûlée', description: 'Classic vanilla custard with caramelized sugar crust and fresh berries', price: 12.99, category: 'Desserts', image: '/images/food/creme-brulee.jpg', rating: 4.8 },
  { id: '10', name: 'Tiramisu', description: 'Layers of espresso-soaked ladyfingers and mascarpone cream', price: 13.99, category: 'Desserts', image: '/images/food/tiramisu.jpg', rating: 4.7 },
  { id: '11', name: 'Signature Old Fashioned', description: 'Bourbon, demerara, Angostura bitters, orange zest, luxardo cherry', price: 16.99, category: 'Drinks', image: '/images/food/old-fashioned.jpg', rating: 4.8 },
  { id: '12', name: 'Espresso Martini', description: 'Vodka, fresh espresso, coffee liqueur, vanilla', price: 15.99, category: 'Drinks', image: '/images/food/espresso-martini.jpg', rating: 4.7 },
];

export const getOrders = (): Order[] => JSON.parse(localStorage.getItem('restaurant_orders') || '[]');
export const saveOrders = (orders: Order[]) => localStorage.setItem('restaurant_orders', JSON.stringify(orders));
