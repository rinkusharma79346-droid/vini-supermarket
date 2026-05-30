'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, MapPin, ShoppingCart, Plus, Minus, X, ChevronRight,
  Phone, Star, Tag, Sparkles, Truck, Clock, Shield, Leaf,
  ArrowUp, MessageCircle, Heart, Zap
} from 'lucide-react'
import { useCartStore } from '@/store/cart-store'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'

// Types
interface Category {
  id: string
  name: string
  slug: string
  emoji: string
  color: string
  description: string
  _count?: { products: number }
}

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  originalPrice: number | null
  emoji: string
  unit: string
  inStock: boolean
  isFeatured: boolean
  isOnSale: boolean
  rating: number
  reviewCount: number
  tags: string | null
  category: Category
}

// ─── HERO BANNER DATA ───
const heroBanners = [
  { title: 'Fresh Produce', subtitle: 'Farm to your door in 30 min', emoji: '🥬', bg: 'from-emerald-500 to-green-600', cta: 'Shop Now', image: '/hero-supermarket.png' },
  { title: 'Amul Premium Ghee', subtitle: '10% off on all dairy today', emoji: '🧈', bg: 'from-amber-400 to-orange-500', cta: 'Grab Deal', image: null },
  { title: 'Organic Essentials', subtitle: '100% certified organic range', emoji: '🌿', bg: 'from-lime-500 to-emerald-600', cta: 'Explore', image: null },
]

// ─── MAIN APP ───
export default function ViniSupermarket() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const categoryRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const { items, addItem, removeItem, updateQuantity, getTotalItems, getTotalPrice, getDeliveryFee, getFreeDeliveryGap, clearCart } = useCartStore()

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products'),
        ])
        const catData = await catRes.json()
        const prodData = await prodRes.json()
        setCategories(catData)
        setProducts(prodData)
      } catch (err) {
        console.error('Fetch error:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  // Filter products
  useEffect(() => {
    async function filterProducts() {
      try {
        const params = new URLSearchParams()
        if (selectedCategory !== 'all') params.set('category', selectedCategory)
        if (searchQuery) params.set('search', searchQuery)
        const res = await fetch(`/api/products?${params.toString()}`)
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.error('Filter error:', err)
      }
    }
    if (!isLoading) filterProducts()
  }, [selectedCategory, searchQuery, isLoading])

  // Auto-rotate hero banners
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroBanners.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Scroll event for back-to-top
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top
  const scrollToTop = useCallback(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()
  const deliveryFee = getDeliveryFee()
  const freeDeliveryGap = getFreeDeliveryGap()

  // WhatsApp checkout
  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return
    const itemLines = items.map(item => `• ${item.emoji} ${item.name} × ${item.quantity} — ₹${item.price * item.quantity}`).join('\n')
    const total = totalPrice + deliveryFee
    const message = `🛒 *Vini Supermarket Order*\n\n📍 A.P. Colony, Gaya\n\n${itemLines}\n\n💰 Subtotal: ₹${totalPrice}\n🚚 Delivery: ${deliveryFee === 0 ? 'FREE ✅' : '₹' + deliveryFee}\n🏷️ *Total: ₹${total}*\n\nPlease confirm my order! 🙏`
    const encoded = encodeURIComponent(message)
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank')
  }

  const getItemQuantity = (productId: string) => {
    return items.find(i => i.id === productId)?.quantity || 0
  }

  const handleAddItem = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      emoji: product.emoji,
      unit: product.unit,
    })
    toast.success(`${product.emoji} ${product.name} added to cart`, {
      duration: 1500,
      style: { background: '#00C853', color: 'white', border: 'none' },
    })
  }

  const featuredProducts = useMemo(() => products.filter(p => p.isFeatured), [products])
  const saleProducts = useMemo(() => products.filter(p => p.isOnSale), [products])

  return (
    <div ref={topRef} className="min-h-screen bg-gray-50/50 max-w-lg mx-auto relative">
      {/* ─── STICKY HEADER ─── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100/80 shadow-sm">
        {/* Location Banner */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <MapPin className="w-3 h-3" />
            <span>⚡ Fast Delivery to </span>
            <span className="font-bold">A.P. Colony, Gaya</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <Clock className="w-3 h-3" />
            <span>30 min</span>
          </div>
        </div>

        {/* Logo + Cart */}
        <div className="px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-200">
              <span className="text-white font-black text-sm tracking-tighter">V</span>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-gray-900 leading-none">Vini</h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-wide">SUPERMARKET</p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 active:scale-95 transition-all duration-150 rounded-full px-3 py-2"
          >
            <ShoppingCart className="w-4.5 h-4.5 text-emerald-700" />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
            {totalItems > 0 && (
              <span className="text-xs font-bold text-emerald-700">₹{totalPrice}</span>
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className={`relative transition-all duration-200 ${isSearchFocused ? 'scale-[1.02]' : ''}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search for groceries, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="pl-9 pr-4 h-10 bg-gray-50 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="pb-32">
        {/* Hero Banner Carousel */}
        <section className="px-4 pt-4">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`bg-gradient-to-br ${heroBanners[heroIndex].bg} p-5 min-h-[140px] flex items-center relative overflow-hidden`}
              >
                {heroBanners[heroIndex].image ? (
                  <img
                    src={heroBanners[heroIndex].image!}
                    alt="Vini Supermarket"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                ) : (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl opacity-20">
                    {heroBanners[heroIndex].emoji}
                  </div>
                )}
                <div className="relative z-10 text-white">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium opacity-90 uppercase tracking-wider">Featured</span>
                  </div>
                  <h2 className="text-xl font-bold leading-tight mb-1">{heroBanners[heroIndex].title}</h2>
                  <p className="text-sm opacity-90 mb-3">{heroBanners[heroIndex].subtitle}</p>
                  <button className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-white/30 active:scale-95 transition-all">
                    {heroBanners[heroIndex].cta} →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {heroBanners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === heroIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Quick Info Strip */}
        <section className="px-4 mt-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: <Truck className="w-3.5 h-3.5" />, text: 'Free Delivery >₹499', color: 'text-emerald-600 bg-emerald-50' },
              { icon: <Clock className="w-3.5 h-3.5" />, text: '30 Min Delivery', color: 'text-amber-600 bg-amber-50' },
              { icon: <Shield className="w-3.5 h-3.5" />, text: 'Quality Assured', color: 'text-blue-600 bg-blue-50' },
            ].map((item, i) => (
              <div key={i} className={`flex items-center gap-1.5 ${item.color} rounded-xl px-2.5 py-2`}>
                {item.icon}
                <span className="text-[10px] font-semibold leading-tight">{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Category Slider */}
        <section className="mt-5">
          <div className="px-4 mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">Shop by Category</h2>
          </div>
          <div
            ref={categoryRef}
            className="flex gap-2 px-4 overflow-x-auto scrollbar-hide pb-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <button
              onClick={() => setSelectedCategory('all')}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all active:scale-95 ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white text-gray-700 border border-gray-100 hover:border-emerald-200'
              }`}
            >
              <span>🏪</span> All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all active:scale-95 ${
                  selectedCategory === cat.slug
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                    : 'bg-white text-gray-700 border border-gray-100 hover:border-emerald-200'
                }`}
              >
                <span>{cat.emoji}</span> {cat.name}
              </button>
            ))}
          </div>
        </section>

        {/* Sale Banner */}
        {saleProducts.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <section className="mt-5 px-4">
            <div className="bg-gradient-to-r from-red-500 to-rose-500 rounded-2xl p-4 flex items-center justify-between relative overflow-hidden">
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-6xl opacity-10">🔥</div>
              <div className="text-white relative z-10">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Mega Sale</span>
                </div>
                <p className="text-sm font-semibold">Up to 25% off on essentials</p>
                <p className="text-xs opacity-80 mt-0.5">Limited time offer</p>
              </div>
              <button
                onClick={() => setSelectedCategory('all')}
                className="relative z-10 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/30 active:scale-95 transition-all"
              >
                Shop →
              </button>
            </div>
          </section>
        )}

        {/* Featured Section */}
        {featuredProducts.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <section className="mt-5">
            <div className="px-4 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h2 className="text-base font-bold text-gray-900">Bestsellers</h2>
              </div>
              <span className="text-xs text-emerald-600 font-semibold">See all →</span>
            </div>
            <div className="flex gap-3 px-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
              {featuredProducts.slice(0, 8).map((product) => (
                <motion.div
                  key={product.id}
                  whileTap={{ scale: 0.97 }}
                  className="flex-shrink-0 w-[140px] bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="h-24 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-4xl relative">
                    {product.emoji}
                    {product.isOnSale && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                        SALE
                      </span>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2 h-8">{product.name}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{product.unit}</p>
                    <div className="flex items-end gap-1.5 mt-1.5">
                      <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-gray-400 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddItem(product)}
                      className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Product Grid */}
        <section className="mt-5 px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">
              {searchQuery ? `Results for "${searchQuery}"` : selectedCategory === 'all' ? 'All Products' : categories.find(c => c.slug === selectedCategory)?.name || 'Products'}
            </h2>
            <span className="text-xs text-gray-400">{products.length} items</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                  <div className="h-32 bg-gray-100" />
                  <div className="p-3 space-y-2">
                    <div className="h-3 bg-gray-100 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                    <div className="h-8 bg-gray-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-5xl">🔍</span>
              <p className="mt-3 text-sm text-gray-500">No products found</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all') }} className="mt-2 text-sm text-emerald-600 font-semibold">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getItemQuantity(product.id)}
                  onAdd={handleAddItem}
                  onIncrement={() => updateQuantity(product.id, getItemQuantity(product.id) + 1)}
                  onDecrement={() => updateQuantity(product.id, getItemQuantity(product.id) - 1)}
                  index={idx}
                />
              ))}
            </div>
          )}
        </section>

        {/* Trust Strip */}
        <section className="mt-8 px-4">
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-4 border border-emerald-100">
            <div className="flex items-center gap-2 mb-3">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-bold text-emerald-800">Why Vini?</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { emoji: '🥬', text: 'Farm Fresh Daily' },
                { emoji: '💰', text: 'Best Prices in Gaya' },
                { emoji: '⚡', text: '30 Min Delivery' },
                { emoji: '✅', text: 'Quality Guaranteed' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-emerald-700">
                  <span>{item.emoji}</span>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ─── FLOATING CART BAR ─── */}
      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-40 max-w-lg mx-auto px-4 pb-4"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-xl shadow-emerald-200/50 active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold">
                  {totalItems}
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">View Basket</p>
                  {freeDeliveryGap > 0 && (
                    <p className="text-[10px] opacity-80">Add ₹{freeDeliveryGap} more for free delivery</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg font-bold">₹{totalPrice}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── CART DRAWER ─── */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-w-lg mx-auto bg-white rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 text-xs">
                    {totalItems} items
                  </Badge>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 active:scale-90 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Delivery Progress */}
              <div className="px-4 py-3 bg-emerald-50/50 border-b border-emerald-100/50">
                {freeDeliveryGap > 0 ? (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-emerald-700 font-medium">
                        🚚 Add ₹{freeDeliveryGap} more for <b>FREE delivery</b>
                      </span>
                    </div>
                    <Progress value={Math.min(100, (totalPrice / 499) * 100)} className="h-1.5 bg-emerald-100" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <span>✅ You qualify for <b>FREE delivery!</b></span>
                  </div>
                )}
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: 'none' }}>
                {items.length === 0 ? (
                  <div className="text-center py-8">
                    <span className="text-5xl">🛒</span>
                    <p className="mt-3 text-sm text-gray-500">Your cart is empty</p>
                    <p className="text-xs text-gray-400 mt-1">Add items to get started</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-3"
                    >
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                        {item.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.unit}</p>
                        <p className="text-sm font-bold text-gray-900 mt-0.5">₹{item.price * item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-gray-50 rounded-xl">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500 active:scale-90 transition-all"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-emerald-600 hover:text-emerald-700 active:scale-90 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {items.length > 0 && (
                <div className="border-t border-gray-100 p-4 space-y-3 bg-white">
                  {/* Price Summary */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-semibold">₹{totalPrice}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Delivery Fee</span>
                      <span className={`font-semibold ${deliveryFee === 0 ? 'text-emerald-600' : ''}`}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="text-lg font-bold text-gray-900">₹{totalPrice + deliveryFee}</span>
                    </div>
                  </div>

                  {/* WhatsApp Checkout Button */}
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl py-3.5 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-200/50 active:scale-[0.98] transition-transform"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Place Order via WhatsApp
                  </button>

                  {/* Clear Cart */}
                  <button
                    onClick={clearCart}
                    className="w-full text-xs text-gray-400 hover:text-red-500 py-1 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-4 z-30 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center border border-gray-100 active:scale-90 transition-transform"
          >
            <ArrowUp className="w-4 h-4 text-gray-600" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ─── FOOTER ─── */}
      <footer className="bg-gray-900 text-white mt-8 pb-8">
        <div className="px-4 pt-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
              <span className="text-white font-black text-sm">V</span>
            </div>
            <div>
              <h3 className="text-base font-bold">Vini Supermarket</h3>
              <p className="text-[10px] text-gray-400 tracking-wide">A.P. COLONY, GAYA</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Your premier grocery & departmental store in A.P. Colony, Gaya. Fresh produce, quality products, and lightning-fast delivery to your doorstep.
          </p>
          <div className="flex items-center gap-3 mb-4">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-gray-300">+91 98765 43210</span>
          </div>
          <Separator className="bg-gray-800" />
          <p className="text-[10px] text-gray-500 mt-4 text-center">
            © 2025 Vini Supermarket. Made with 💚 in Gaya
          </p>
        </div>
      </footer>
    </div>
  )
}

// ─── PRODUCT CARD COMPONENT ───
function ProductCard({
  product,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  index,
}: {
  product: Product
  quantity: number
  onAdd: (product: Product) => void
  onIncrement: () => void
  onDecrement: () => void
  index: number
}) {
  const gradientBg = [
    'from-emerald-50 to-green-50',
    'from-amber-50 to-yellow-50',
    'from-rose-50 to-pink-50',
    'from-sky-50 to-blue-50',
    'from-violet-50 to-purple-50',
    'from-orange-50 to-amber-50',
  ][index % 6]

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Image Area */}
      <div className={`relative h-28 bg-gradient-to-br ${gradientBg} flex items-center justify-center`}>
        <span className="text-5xl select-none">{product.emoji}</span>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isOnSale && (
            <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
              -{discount}%
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-amber-400 text-amber-900 text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-current" /> Best
            </span>
          )}
        </div>

        {/* Quick actions */}
        <button className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center">
          <Heart className="w-3 h-3 text-gray-400" />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2 h-8">{product.name}</p>
        <p className="text-[10px] text-gray-400 mt-0.5">{product.unit}</p>

        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-2.5 h-2.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                />
              ))}
            </div>
            <span className="text-[9px] text-gray-400">({product.reviewCount})</span>
          </div>
        )}

        {/* Price Row */}
        <div className="flex items-end gap-1.5 mt-1.5">
          <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-[10px] text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Add Button */}
        <div className="mt-2">
          {quantity === 0 ? (
            <button
              onClick={() => onAdd(product)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold py-2 rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm shadow-emerald-100"
            >
              <Plus className="w-3 h-3" /> Add
            </button>
          ) : (
            <div className="flex items-center justify-between bg-emerald-50 rounded-xl px-1 py-0.5">
              <button
                onClick={onDecrement}
                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-emerald-600 hover:bg-red-50 hover:text-red-500 active:scale-90 transition-all shadow-sm"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <motion.span
                key={quantity}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="text-sm font-bold text-emerald-700 min-w-[24px] text-center"
              >
                {quantity}
              </motion.span>
              <button
                onClick={onIncrement}
                className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white hover:bg-emerald-700 active:scale-90 transition-all shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
