export const BRAND = {
  name: "Menata Coffee & Eatery",
  tagline: "Ruang Tenang untuk Kopi & Cerita",
  description:
    "Cafe estetik dengan suasana tenang, intimate, dan natural. Memiliki courtyard outdoor yang nyaman dan menjadi daya tarik utama. Dikenal sebagai hidden gem di Cianjur.",
  address: "Jl. KH Abdullah Bin Nuh No.76–78, Cianjur",
  phone: "083840517052",
  whatsapp: "6283840517052",
  instagram: "https://www.instagram.com/menatacoffeeeatery/",
  mapsUrl:
    "https://www.google.com/maps/place/Menata+Coffee+%26+Eatery/@-6.8233499,107.1278712,18z/data=!4m6!3m5!1s0x2e6831c64fb195c7:0x1fa40364a64dd81c!8m2!3d-6.8224375!4d107.1284768!16s%2Fg%2F11w902pvj9!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
  mapsLink:
    "https://www.google.com/maps/place/Menata+Coffee+%26+Eatery/@-6.8233499,107.1278712,18z/data=!4m6!3m5!1s0x2e6831c64fb195c7:0x1fa40364a64dd81c!8m2!3d-6.8224375!4d107.1284768!16s%2Fg%2F11w902pvj9!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
};

export const OPENING_HOURS = [
  { days: "Senin – Kamis", open: "08:00", close: "22:00", dayIndices: [1, 2, 3, 4] },
  { days: "Jumat – Sabtu", open: "08:00", close: "23:00", dayIndices: [5, 6] },
  { days: "Minggu", open: "06:00", close: "22:00", dayIndices: [0] },
];

export const FEATURES = [
  { icon: "📶", label: "High-Speed Connectivity" },
  { icon: "🌿", label: "Natural Courtyard" },
  { icon: "✨", label: "Intimate Ambience" },
  { icon: "💻", label: "Productive Sanctuary" },
  { icon: "📸", label: "Modern Aesthetics" },
  { icon: "☕", label: "Specialty Brewing" },
];

export const STATS = [
  { value: "4.9", label: "Rating", suffix: "⭐" },
  { value: "1.3K+", label: "Reviews", suffix: "" },
  { value: "25K–50K", label: "Price Range", suffix: "" },
  { value: "Cozy & Calm", label: "Ambience", suffix: "" },
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Caramel Cheese Coffee",
    category: "Coffee",
    price: "32K",
    description: "Perpaduan sempurna karamel lembut dan keju creamy dengan espresso rich",
    image: "/images/Menu/img63.webp",
    featured: true,
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Mocha Coffee",
    category: "Coffee",
    price: "28K",
    description: "Espresso bold dengan sentuhan cokelat premium dan susu segar",
    image: "/images/Menu/img69.webp",
    featured: false,
    tag: "",
  },
  {
    id: 3,
    name: "Manual Brew",
    category: "Coffee",
    price: "35K",
    description: "Kopi single origin diseduh dengan metode pour-over terbaik",
    image: "/images/Menu/img78.webp",
    featured: true,
    tag: "Specialty",
  },
  {
    id: 4,
    name: "Mango Tango",
    category: "Non-Coffee",
    price: "25K",
    description: "Minuman segar mangga dengan sentuhan asam manis yang menyegarkan",
    image: "/images/Menu/img84.webp",
    featured: false,
    tag: "Favorite",
  },
  {
    id: 5,
    name: "Rice Bowl",
    category: "Food",
    price: "45K",
    description: "Nasi bowl dengan lauk premium, sayuran segar, dan saus signature",
    image: "/images/Menu/img90.webp",
    featured: true,
    tag: "Must Try",
  },
  {
    id: 6,
    name: "Pasta Signature",
    category: "Food",
    price: "48K",
    description: "Pasta al dente dengan saus creamy mushroom dan parmesan pilihan",
    image: "/images/Menu/img96.webp",
    featured: false,
    tag: "",
  },
  {
    id: 7,
    name: "Dessert of the Day",
    category: "Dessert",
    price: "30K",
    description: "Kreasi dessert harian dari dapur kami yang selalu fresh dan memanjakan",
    image: "/images/Menu/img102.webp",
    featured: true,
    tag: "Daily Special",
  },
  {
    id: 8,
    name: "Iced Matcha Latte",
    category: "Non-Coffee",
    price: "30K",
    description: "Pure Japanese matcha dengan susu creamy dan gula aren organik",
    image: "/images/Menu/img132.webp",
    featured: false,
    tag: "Premium",
  },
  {
    id: 9,
    name: "Signature Croissant",
    category: "Dessert",
    price: "24K",
    description: "Buttery, flaky croissant klasik yang dipanggang fresh setiap pagi",
    image: "/images/Menu/img138.webp",
    featured: false,
    tag: "Fresh",
  },
];

export const MENU_CATEGORIES = ["All", "Coffee", "Non-Coffee", "Food", "Dessert"];

export const TESTIMONIALS = [
  {
    name: "Rizky Pratama",
    role: "Content Creator",
    avatar: "RP",
    rating: 5,
    text: "Tempat ini beneran hidden gem! Suasananya tenang banget, perfect buat kerja atau nugas. Kopinya enak, wi-fi kenceng, dan yang bikin nagih itu outdoor courtyard-nya — feels like escape from the city!",
    date: "2 minggu lalu",
  },
  {
    name: "Sari Dewi",
    role: "Food Blogger",
    avatar: "SD",
    rating: 5,
    text: "Menata Coffee jadi favorit saya di Cianjur. Aestheticnya keren abis, foto-fotoan di sini auto bagus semua. Caramel Cheese Coffee-nya wajib dicoba — seriously one of the best I've had!",
    date: "1 bulan lalu",
  },
  {
    name: "Budi Santoso",
    role: "Pengusaha",
    avatar: "BS",
    rating: 5,
    text: "Sering meeting di sini karena suasananya kondusif dan tidak berisik. Staff ramah, kopi selalu konsisten, dan tempatnya nyaman untuk duduk lama. Highly recommended untuk remote work!",
    date: "3 minggu lalu",
  },
  {
    name: "Alya Putri",
    role: "Mahasiswi",
    avatar: "AP",
    rating: 5,
    text: "Dateng sama teman-teman dan langsung jatuh cinta sama tempatnya! Outdoor courtyard-nya vibes banget, bikin betah berjam-jam. Harganya juga reasonable untuk kualitas sebagus ini.",
    date: "1 minggu lalu",
  },
];

export const MARQUEE_ITEMS = [
  "Specialty Coffee",
  "Artisan Dessert",
  "Natural Ambience",
  "Serene Sanctuary",
  "Hidden Gem Cianjur",
  "Modern Minimalist",
  "Creative Space",
  "Boutique Eatery",
  "Intimate Moments",
  "Crafted with Passion",
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Ambience", href: "#ambience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export const GALLERY_IMAGES = [
  { src: "/images/Reviewer/1.webp", alt: "Customer Moment 1" },
  { src: "/images/Reviewer/2.webp", alt: "Customer Moment 2" },
  { src: "/images/Reviewer/3.webp", alt: "Customer Moment 3" },
  { src: "/images/Reviewer/4.webp", alt: "Customer Moment 4" },
  { src: "/images/Reviewer/5.webp", alt: "Customer Moment 5" },
  { src: "/images/Reviewer/6.webp", alt: "Customer Moment 6" },
  { src: "/images/Reviewer/7.webp", alt: "Customer Moment 7" },
];
