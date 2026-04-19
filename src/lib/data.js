export const sampleProducts = [
  {
    id: "1",
    name: "Italian Leather Messenger Bag",
    description:
      "Authentic Italian leather messenger bag in excellent condition. Minor patina adds to the character. Perfect for daily commute or casual outings.",
    price: 245000,
    originalPrice: 890000,
    condition: "like_new",
    category: "Bags",
    images: ["/images/products/bag1.jpg"],
    seller: {
      id: "u1",
      name: "Sarah Mitchell",
      image: null,
      rating: 4.8,
      totalSales: 23,
    },
    createdAt: "2026-04-15T10:00:00Z",
    views: 142,
  },
  {
    id: "2",
    name: "Nike Air Max 90 — Size 42",
    description:
      "Classic Nike Air Max 90 in white/black colorway. Worn only a handful of times. Comes with original box and extra laces.",
    price: 480000,
    originalPrice: 1800000,
    condition: "like_new",
    category: "Shoes",
    images: ["/images/products/shoes1.jpg"],
    seller: {
      id: "u2",
      name: "James Chen",
      image: null,
      rating: 4.9,
      totalSales: 47,
    },
    createdAt: "2026-04-14T08:30:00Z",
    views: 298,
  },
  {
    id: "3",
    name: "Vintage Casio F-91W Watch",
    description:
      "The iconic Casio F-91W in pristine condition. Battery recently replaced. A timeless classic that never goes out of style.",
    price: 120000,
    originalPrice: 350000,
    condition: "good",
    category: "Accessories",
    images: ["/images/products/watch1.jpg"],
    seller: {
      id: "u3",
      name: "Alex Rivera",
      image: null,
      rating: 4.6,
      totalSales: 12,
    },
    createdAt: "2026-04-13T15:00:00Z",
    views: 89,
  },
  {
    id: "4",
    name: "MacBook Pro 2021 — M1 Pro 16GB",
    description:
      "MacBook Pro 14-inch 2021 with M1 Pro chip, 16GB RAM, 512GB SSD. Battery health at 92%. Comes with original charger and box.",
    price: 12500000,
    originalPrice: 28000000,
    condition: "good",
    category: "Electronics",
    images: ["/images/products/macbook1.jpg"],
    seller: {
      id: "u4",
      name: "Diana Putri",
      image: null,
      rating: 5.0,
      totalSales: 8,
    },
    createdAt: "2026-04-12T12:00:00Z",
    views: 534,
  },
  {
    id: "5",
    name: "Uniqlo Down Jacket — Size M",
    description:
      "Uniqlo ultra-light down jacket in navy. Excellent insulation, very lightweight. Only worn one season. Perfect for travel.",
    price: 180000,
    originalPrice: 600000,
    condition: "like_new",
    category: "Clothing",
    images: ["/images/products/jacket1.jpg"],
    seller: {
      id: "u1",
      name: "Sarah Mitchell",
      image: null,
      rating: 4.8,
      totalSales: 23,
    },
    createdAt: "2026-04-11T09:00:00Z",
    views: 201,
  },
  {
    id: "6",
    name: "Harry Potter Complete Box Set",
    description:
      "Complete collection of Harry Potter books (1-7) in excellent condition. Minor shelf wear. Perfect for any Potterhead.",
    price: 350000,
    originalPrice: 900000,
    condition: "good",
    category: "Books",
    images: ["/images/products/books1.jpg"],
    seller: {
      id: "u5",
      name: "Michael Brown",
      image: null,
      rating: 4.7,
      totalSales: 31,
    },
    createdAt: "2026-04-10T14:00:00Z",
    views: 167,
  },
  {
    id: "7",
    name: "Sony WH-1000XM5 Headphones",
    description:
      "Industry-leading noise-cancelling headphones. Comes with carrying case, cable, and original packaging. Battery life still excellent.",
    price: 2200000,
    originalPrice: 4500000,
    condition: "like_new",
    category: "Electronics",
    images: ["/images/products/headphones1.jpg"],
    seller: {
      id: "u2",
      name: "James Chen",
      image: null,
      rating: 4.9,
      totalSales: 47,
    },
    createdAt: "2026-04-09T11:00:00Z",
    views: 412,
  },
  {
    id: "8",
    name: "IKEA KALLAX Shelf Unit — White",
    description:
      "IKEA KALLAX 4x2 shelf unit in white. Good condition with minor surface scratches. Already disassembled for easy pickup.",
    price: 400000,
    originalPrice: 1200000,
    condition: "used",
    category: "Furniture",
    images: ["/images/products/shelf1.jpg"],
    seller: {
      id: "u3",
      name: "Alex Rivera",
      image: null,
      rating: 4.6,
      totalSales: 12,
    },
    createdAt: "2026-04-08T16:00:00Z",
    views: 95,
  },
];

export const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Shoes",
  "Bags",
  "Accessories",
  "Books",
  "Furniture",
  "Sports",
  "Other",
];

export const conditions = [
  { value: "all", label: "All Conditions" },
  { value: "new", label: "New" },
  { value: "like_new", label: "Like New" },
  { value: "good", label: "Good" },
  { value: "used", label: "Used" },
];

export function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
