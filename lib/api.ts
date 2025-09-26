const API_BASE_URL = "http://157.230.148.231:8005/api"

export interface User {
  id: number
  name: string
  email: string
  role: "ADMIN" | "MODERATOR" | "USER"
}

export interface AuthResponse {
  user: User
  token: string
}

export interface Product {
  id: number
  category_id: number
  category: string
  name: string
  stock: number
  price: number
  image: string
}

export interface Category {
  id: number
  name: string
  description: string
}

export interface CartItem {
  id: number
  product_id: number
  quantity: number
  product: {
    id: number
    category: string
    name: string
    stock: number
    price: number
    image: string
  }
}

export interface Address {
  id: number
  street: string
  number: string
  city: string
  country: string
  latitude?: number
  longitude?: number
  user_id: {
    id: number
    name: string
  }
}

export interface Order {
  id: number
  user_id: number
  address_id: number
  coupon_id?: number
  orderDate: string
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "COMPLETED" | "CANCELED"
  totalAmount: number
  items: Array<{
    product_id: number
    category: string
    name: string
    quantity: number
    unitPrice: number
    image: string
  }>
}

class ApiClient {
  private token: string | null = null

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  setToken(token: string) {
    this.token = token
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token)
    }
  }

  clearToken() {
    this.token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    const jsonResponse = await response.json()

    return jsonResponse.data || jsonResponse
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<AuthResponse> {
    return this.request<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    return this.request<AuthResponse>("/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    })
  }

  // Product endpoints
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>("/products")
  }

  async getProduct(id: number): Promise<Product> {
    return this.request<Product>(`/products/${id}`)
  }

  // Category endpoints
  async getCategories(): Promise<Category[]> {
    return this.request<Category[]>("/categories")
  }

  async getCategory(id: number): Promise<Category> {
    return this.request<Category>(`/categories/${id}`)
  }

  // Cart endpoints
  async getCart(): Promise<CartItem[]> {
    return this.request<CartItem[]>("/cart")
  }

  async addToCart(product_id: number, quantity: number): Promise<void> {
    return this.request<void>("/cart", {
      method: "POST",
      body: JSON.stringify({ product_id, quantity }),
    })
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<void> {
    return this.request<void>(`/cart/${cartItemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    })
  }

  async removeFromCart(cartItemId: number): Promise<void> {
    return this.request<void>(`/cart/${cartItemId}`, {
      method: "DELETE",
    })
  }

  async clearCart(): Promise<void> {
    return this.request<void>("/cart", {
      method: "DELETE",
    })
  }

  // Address endpoints
  async getAddresses(): Promise<Address[]> {
    return this.request<Address[]>("/addresses")
  }

  async createAddress(address: Omit<Address, "id" | "user_id">): Promise<Address> {
    return this.request<Address>("/addresses", {
      method: "POST",
      body: JSON.stringify(address),
    })
  }

  async updateAddress(addressId: number, addressData: Partial<Omit<Address, "id" | "user_id">>): Promise<Address> {
    return this.request<Address>(`/addresses/${addressId}`, {
      method: "PUT",
      body: JSON.stringify(addressData),
    })
  }

  async deleteAddress(addressId: number): Promise<void> {
    return this.request<void>(`/addresses/${addressId}`, {
      method: "DELETE",
    })
  }

  // Order endpoints
  async createOrder(address_id: number, coupon_id?: number): Promise<Order> {
    return this.request<Order>("/orders", {
      method: "POST",
      body: JSON.stringify({ address_id, coupon_id }),
    })
  }

  async getOrders(): Promise<Order[]> {
    return this.request<Order[]>("/orders")
  }

  async getOrder(id: number): Promise<Order> {
    return this.request<Order>(`/orders/${id}`)
  }

  async cancelOrder(id: number): Promise<void> {
    return this.request<void>(`/orders/${id}/cancel`, {
      method: "POST",
    })
  }

  // Admin order management
  async getAllOrders(): Promise<Order[]> {
    return this.request<Order[]>("/orders")
  }

  async updateOrderStatus(id: number, status: Order["status"]): Promise<void> {
    return this.request<void>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    })
  }

  // User profile endpoints
  async updateUser(userId: number, userData: { name?: string; email?: string; password?: string }): Promise<User> {
    return this.request<User>(`/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(userData),
    })
  }
}

export const apiClient = new ApiClient()
