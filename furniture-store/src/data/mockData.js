export const categories = [
  { id: 1, name: "غرف النوم", nameEn: "Bedrooms", icon: "🛏️", count: 12 },
  { id: 2, name: "غرف الجلوس", nameEn: "Living Rooms", icon: "🛋️", count: 18 },
  { id: 3, name: "غرف الطعام", nameEn: "Dining Rooms", icon: "🍽️", count: 9 },
  { id: 4, name: "المكاتب", nameEn: "Offices", icon: "💼", count: 7 },
  { id: 5, name: "الأطفال", nameEn: "Kids", icon: "🧸", count: 11 },
  { id: 6, name: "المطابخ", nameEn: "Kitchens", icon: "🍳", count: 6 },
];

export const products = [
  {
    id: 1,
    name: "طقم غرفة نوم ملكي",
    category: 1,
    price: 2500000,
    description: "طقم غرفة نوم فاخر مصنوع من خشب الجوز الطبيعي، يتضمن سرير كبير وخزانة ملابس وطاولتين جانبيتين. تصميم عصري يجمع بين الأناقة والمتانة.",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    ],
    featured: true,
    inStock: true,
  },
  {
    id: 2,
    name: "كنبة زاوية L فاخرة",
    category: 2,
    price: 1800000,
    description: "كنبة زاوية واسعة ومريحة مغطاة بقماش المخمل الفاخر. مثالية لغرف الجلوس الكبيرة، تأتي بألوان متعددة.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
    ],
    featured: true,
    inStock: true,
  },
  {
    id: 3,
    name: "طاولة طعام خشب البلوط",
    category: 3,
    price: 950000,
    description: "طاولة طعام أنيقة من خشب البلوط الطبيعي تتسع لـ 8 أشخاص. تصميم بسيط وراقي يناسب جميع ديكورات المنازل.",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    ],
    featured: false,
    inStock: true,
  },
  {
    id: 4,
    name: "مكتب تنفيذي فاخر",
    category: 4,
    price: 750000,
    description: "مكتب تنفيذي واسع بتصميم عصري مع أدراج تخزين متعددة. مثالي للمكاتب والمنازل.",
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
    ],
    featured: true,
    inStock: true,
  },
  {
    id: 5,
    name: "غرفة أطفال ملونة",
    category: 5,
    price: 1200000,
    description: "غرفة أطفال كاملة بألوان زاهية وتصميم مرح. تشمل سرير بطابقين وخزانة ومكتب دراسة.",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    ],
    featured: false,
    inStock: true,
  },
  {
    id: 6,
    name: "طقم جلوس كلاسيكي",
    category: 2,
    price: 2200000,
    description: "طقم جلوس كلاسيكي فاخر مكون من 7 قطع، مغطى بالجلد الطبيعي. يضفي طابعاً راقياً على غرفة جلوسك.",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    ],
    featured: true,
    inStock: false,
  },
  {
    id: 7,
    name: "خزانة ملابس بيضاء",
    category: 1,
    price: 680000,
    description: "خزانة ملابس عصرية بتصميم أبيض نظيف مع مرايا انزلاقية. توفر مساحة تخزين واسعة.",
    images: [
      "https://images.unsplash.com/photo-1558997519-83ea9252edc8?w=800&q=80",
    ],
    featured: false,
    inStock: true,
  },
  {
    id: 8,
    name: "مطبخ كلاسيك فاخر",
    category: 6,
    price: 5500000,
    description: "مطبخ كامل بتصميم كلاسيكي راقي مع خزائن خشبية فاخرة وسطح رخامي. يتضمن جميع الملحقات.",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    ],
    featured: true,
    inStock: true,
  },
];

export const storeInfo = {
  name: "عبد الرزاق العيساوي",
  tagline: "الأثاث الفاخر لمنزلك الجميل",
  description: "معرض عبد الرزاق العيساوي للأثاث الفاخر، نقدم أجود أنواع الأثاث المصنوع من أفضل الخامات. نحن نؤمن بأن منزلك يستحق الأفضل.",
  phone: "07801234567",
  phone2: "07901234567",
  email: "info@aleissawi-furniture.com",
  address: "العراق، الرمادي، شارع الحبانية",
  workHours: "السبت - الخميس: 9 صباحاً - 9 مساءً",
  established: "2005",
  facebook: "#",
  instagram: "#",
  whatsapp: "07801234567",
};
