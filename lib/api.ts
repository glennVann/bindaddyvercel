const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category?: {
    id: number;
    name: string;
  };
}

export interface CartItem {
  cartItemId: number;
  productId: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Cart {
  cartId: number;
  customerId: number;
  cartItems: CartItem[];
}

export interface Order {
  orderId: number;
  orderNumber: string;
  customerId: number;
  customerName: string;
  email: string;
  orderDate: string;
  deliveryDate: string;
  deliveryTime: string;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  totalAmount: number;
  status: string;
  items: OrderItem[];
}

export interface OrderItem {
  orderItemId: number;
  productId: number;
  itemType: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

class ApiService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = API_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.apiUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getProduct(id: number): Promise<Product> {
    return this.request<Product>(`/products/${id}`);
  }

  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    return this.request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    return this.request<Product>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  async deleteProduct(id: number): Promise<void> {
    await this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Cart
  async getCart(customerId: number): Promise<Cart> {
    return this.request<Cart>(`/cart/${customerId}`);
  }

  async addToCart(
    customerId: number,
    productId: number,
    quantity: number,
    price: number,
    itemType: string = 'Rent'
  ): Promise<CartItem> {
    return this.request<CartItem>('/cart/add', {
      method: 'POST',
      body: JSON.stringify({
        customerId,
        productId,
        quantity,
        price,
        itemType,
      }),
    });
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<CartItem> {
    return this.request<CartItem>(`/cart/update/${cartItemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(cartItemId: number): Promise<void> {
    await this.request(`/cart/remove/${cartItemId}`, {
      method: 'DELETE',
    });
  }

  async clearCart(customerId: number): Promise<void> {
    await this.request(`/cart/clear/${customerId}`, {
      method: 'DELETE',
    });
  }

  // Checkout
  async processCheckout(orderData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
    deliveryDate: string;
    deliveryTime: string;
    specialInstructions?: string;
  }): Promise<Order> {
    return this.request<Order>('/checkout/process', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getCustomerOrders(customerId: number): Promise<Order[]> {
    return this.request<Order[]>(`/checkout/orders/${customerId}`);
  }

  async getOrder(orderId: number): Promise<Order> {
    return this.request<Order>(`/checkout/order/${orderId}`);
  }

  async updateOrderStatus(orderId: number, status: string): Promise<void> {
    await this.request(`/checkout/order/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Payment
  async createPaymentIntent(data: {
    customerId: number;
    email: string;
    firstName: string;
    lastName: string;
  }): Promise<{
    clientSecret: string;
    publishableKey: string;
    amount: number;
    subtotal: number;
    tax: number;
    deliveryFee: number;
  }> {
    return this.request('/payment/create-payment-intent', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async confirmPayment(data: {
    paymentIntentId: string;
    customerId: number;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
    deliveryDate: string;
    deliveryTime: string;
    specialInstructions?: string;
  }): Promise<Order> {
    return this.request<Order>('/payment/confirm-payment', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getPaymentStatus(paymentIntentId: string): Promise<{
    status: string;
    amount: number;
    currency: string;
    created: string;
  }> {
    return this.request(`/payment/payment-status/${paymentIntentId}`);
  }
}

export const api = new ApiService();
