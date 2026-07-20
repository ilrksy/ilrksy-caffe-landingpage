import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Coffee, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Calendar, 
  Users, 
  ShoppingBag, 
  Heart, 
  Trash2, 
  Sparkles, 
  Info, 
  ArrowRight, 
  ArrowUp,
  Languages, 
  Star,
  Check,
  Award,
  BookOpen,
  X,
  Plus,
  Edit,
  LogOut,
  Undo,
  Save
} from "lucide-react";
import { GALLERY_ITEMS, FULL_MENU, TESTIMONIALS, Product } from "./data";

// Custom premium components
import { PillNav } from "./components/PillNav";
import { LiquidEther } from "./components/LiquidEther";
import { AnimatedH3 } from "./components/AnimatedH3";
import { RolodexText } from "./components/RolodexText";

// Register ScrollTrigger safely for browser environment
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DEFAULT_TRANSLATIONS = {
  ms: {
    announcement: "✨ Penghantaran Percuma untuk tempahan Kotak Pastri Premium melebihi RM50! ✨",
    brandName: "ILRKSY Cafe",
    tagline: "Kopitiam Klasik & Bakeri Modern",
    navHome: "Utama",
    navAbout: "Tentang Kami",
    navGallery: "Tandatangan",
    navBox: "Bina Kotak",
    navMenu: "Menu Kami",
    navReserve: "Tempahan",
    heroTitle: "Seni Roti Artisan & Kopi Istimewa",
    heroSub: "Setiap keping roti dibakar segar dengan yis liar 48 jam. Setiap cawan kopi dibancuh dengan jiwa yang teliti.",
    heroCta1: "Teroka Galeri",
    heroCta2: "Tempah Meja",
    badgeFresh: "Dibakar Segar 6 Pagi",
    badgeRating: "Penilaian Kopi ★ 4.9",
    storyTitle: "Kisah Tepung, Air & Masa",
    storySub: "Mengapa ILRKSY Cafe Berbeza",
    storyP1: "Kami percaya bahawa pembuatan roti dan kopi yang baik tidak boleh digesa-gesa. Roti Sourdough kami melalui proses penapaian sejuk selama 48 jam untuk menghasilkan tekstur kenyal yang sihat dan kerak karamel yang kaya aroma.",
    storyP2: "Biji kopi kami pula dibeli secara adil dari ladang Sumatra dan Liberica tempatan, dipanggang secara sederhana untuk mengeluarkan rasa coklat gelap klasik yang digemari rakyat Malaysia.",
    feature1Title: "Penapaian 48 Jam",
    feature1Desc: "Lebih ringan pada perut, kaya dengan khasiat semulajadi dan asid laktik baik.",
    feature2Title: "100% Mentega Normandy",
    feature2Desc: "Menggunakan mentega bermentega tulen Perancis untuk pastri berlapis rangup.",
    feature3Title: "Ekstraksi Sempurna",
    feature3Desc: "Setiap titisan espresso dilaraskan mengikut suhu dan nisbah emas.",
    galleryTitle: "Siri Tandatangan Kami",
    gallerySubtitle: "Skrol ke bawah secara menegak untuk meluncur galeri produk premium kami secara melintang.",
    galleryHint: "← Skrol ke bawah untuk melihat lebih banyak →",
    boxTitle: "Bina Kotak Pastri Premium Anda (Kombinasi 4)",
    boxSub: "Pilih 4 pastri kegemaran anda untuk diletakkan di dalam Kotak Hadiah Premium kami. Sesuai untuk dinikmati bersama keluarga atau sebagai hadiah.",
    boxFull: "Kotak anda telah penuh! Klik 'Tempah Kotak Ini' di bawah untuk membuat tempahan.",
    boxEmpty: "Kotak anda masih kosong. Pilih pastri di bawah untuk mengisinya!",
    boxSubtotal: "Subjumlah Pastri",
    boxDiscount: "Diskaun Kotak (10%)",
    boxTotal: "Harga Kotak",
    btnAddToBox: "Tambah ke Kotak",
    btnRemove: "Padam",
    btnOrderBox: "Tempah Kotak Ini",
    boxSlot: "Slot",
    menuTitle: "Katalog Hidangan Penuh",
    menuSub: "Dibuat dengan teliti menggunakan bahan premium halal sahaja.",
    catAll: "Semua",
    catBakery: "Sourdough & Roti",
    catPastry: "Pastri Berlapis",
    catEspresso: "Kopi Klasik",
    catSignature: "Minuman Tandatangan",
    viewIngredients: "Lihat Ramuan & Nota",
    formTitle: "Tempahan & Pra-Pesanan",
    formSub: "Sila isi borang di bawah untuk menempah meja makan atau membuat pra-pesanan Kotak Pastri untuk diambil di kedai.",
    labelName: "Nama Penuh",
    labelPhone: "Nombor Telefon",
    labelDate: "Tarikh Pilihan",
    labelTime: "Waktu Pengambilan / Hadir",
    labelGuests: "Bilangan Tetamu",
    labelNotes: "Nota Khas / Permintaan Tambahan",
    labelType: "Jenis Tempahan",
    typeTable: "Tempahan Meja Makan",
    typeBox: "Ambil Kotak Pastri Kustom",
    btnSubmit: "Hantar Tempahan Selamat",
    submitting: "Memproses Tempahan...",
    successTitle: "Tempahan Berjaya Diterima!",
    successSub: "Sila simpan tiket digital di bawah. Tunjukkan QR kod ini kepada barista kami semasa ketibaan.",
    ticketCode: "Kod Tempahan",
    ticketStatus: "Status Tempahan",
    ticketConfirmed: "DISAHKAN",
    ticketDetails: "Butiran Tiket",
    ticketBoxDetails: "Kandungan Kotak",
    ticketReset: "Buat Tempahan Baru",
    faqTitle: "Soalan Lazim",
    hoursTitle: "Waktu Operasi",
    hoursWeekdays: "Isnin - Jumaat",
    hoursWeekends: "Sabtu - Ahad",
    addressTitle: "Lokasi Kami",
    footerDesc: "Mengembalikan jiwa roti tradisional dan kopi segar dalam suasana santai modern di tengah kota.",
    notSpecified: "Tiada nota tambahan",
    allergens: "Alergen",
    tasteNotes: "Nota Rasa",
    close: "Tutup"
  },
  en: {
    announcement: "✨ Free Delivery for Premium Pastry Box orders above RM50! ✨",
    brandName: "ILRKSY Cafe",
    tagline: "Classic Kopitiam & Modern Bakery",
    navHome: "Home",
    navAbout: "About Us",
    navGallery: "Signatures",
    navBox: "Build a Box",
    navMenu: "Our Menu",
    navReserve: "Reservations",
    heroTitle: "Artisan Bread Craft & Specialty Coffee",
    heroSub: "Every loaf is freshly baked using a 48-hour wild yeast fermentation. Every cup is brewed with a meticulous soul.",
    heroCta1: "Explore Signatures",
    heroCta2: "Book a Table",
    badgeFresh: "Freshly Baked at 6 AM",
    badgeRating: "★ 4.9 Coffee Rating",
    storyTitle: "A Story of Flour, Water & Time",
    storySub: "Why ILRKSY Cafe Stands Apart",
    storyP1: "We believe exceptional baking and coffee brewing cannot be rushed. Our sourdough loaves undergo a cold 48-hour fermentation cycle, yielding a wonderfully digestible crumb and a rich, deeply caramelized crust.",
    storyP2: "Our green coffee beans are ethically sourced from Sumatra and local Liberica farmers, roasted in medium profiles to bring out that vintage dark-chocolate body highly loved by locals.",
    feature1Title: "48-Hour Fermentation",
    feature1Desc: "Easier on the gut, richer in natural nutrients and good lactic acids.",
    feature2Title: "100% Normandy Butter",
    feature2Desc: "Crafted with pure French AOP butter for crispy, golden laminated layers.",
    feature3Title: "Golden Ratio Extraction",
    feature3Desc: "Every shot of espresso is precisely dialed for temperature and brew ratio.",
    galleryTitle: "Our Signature Series",
    gallerySubtitle: "Scroll down vertically to slide horizontally through our premium product gallery.",
    galleryHint: "← Scroll down to slide →",
    boxTitle: "Build Your Premium Pastry Box (Pick 4)",
    boxSub: "Select any 4 of your favorite pastries to fill our Premium Gift Tray. Perfect for sharing or gifting to loved ones.",
    boxFull: "Your box is full! Click 'Pre-order This Box' below to reserve your selection.",
    boxEmpty: "Your box is currently empty. Choose pastries below to fill it!",
    boxSubtotal: "Pastry Subtotal",
    boxDiscount: "Box Discount (10%)",
    boxTotal: "Box Price",
    btnAddToBox: "Add to Box",
    btnRemove: "Remove",
    btnOrderBox: "Pre-order This Box",
    boxSlot: "Slot",
    menuTitle: "Complete Culinary Menu",
    menuSub: "Handcrafted using only premium halal-certified ingredients.",
    catAll: "All",
    catBakery: "Sourdough & Loaves",
    catPastry: "Laminated Pastries",
    catEspresso: "Classic Espresso",
    catSignature: "Signature Drinks",
    viewIngredients: "View Recipe & Notes",
    formTitle: "Reservations & Pre-orders",
    formSub: "Fill in the details below to reserve a dine-in table or pre-order your custom pastry box for instore collection.",
    labelName: "Full Name",
    labelPhone: "Phone Number",
    labelDate: "Preferred Date",
    labelTime: "Arrival / Pickup Time",
    labelGuests: "Number of Guests",
    labelNotes: "Special Notes / Custom Requests",
    labelType: "Booking Type",
    typeTable: "Dine-In Table Reservation",
    typeBox: "Custom Pastry Box Pickup",
    btnSubmit: "Submit Secure Reservation",
    submitting: "Processing Booking...",
    successTitle: "Reservation Confirmed!",
    successSub: "Please save the digital ticket below. Present this QR code to our barista upon arrival.",
    ticketCode: "Reservation Code",
    ticketStatus: "Booking Status",
    ticketConfirmed: "CONFIRMED",
    ticketDetails: "Ticket Details",
    ticketBoxDetails: "Box Contents",
    ticketReset: "Create New Reservation",
    faqTitle: "Frequently Asked Questions",
    hoursTitle: "Opening Hours",
    hoursWeekdays: "Monday - Friday",
    hoursWeekends: "Saturday - Sunday",
    addressTitle: "Our Location",
    footerDesc: "Restoring the soul of traditional sourdough baking and fresh, specialty coffee in a warm modern space.",
    notSpecified: "No custom requests specified",
    allergens: "Allergens",
    tasteNotes: "Taste Notes",
    close: "Close"
  }
};

const FAQS = [
  {
    question: "Do you take custom orders?",
    malayQuestion: "Adakah anda menerima tempahan tersuai?",
    answer: "Yes, we do! We specialize in custom artisanal bread baskets, celebration pastry boxes, and catering for private events. Please place custom orders at least 3-5 days in advance via our reservation form below or by contacting us directly.",
    malayAnswer: "Ya, kami ada! Kami pakar dalam bakul roti artisan tersuai, kotak pastri keraian, dan katering untuk acara peribadi. Sila buat tempahan tersuai sekurang-kurangnya 3-5 hari lebih awal melalui borang tempahan kami di bawah atau hubungi kami terus."
  },
  {
    question: "What are your ingredients sources?",
    malayQuestion: "Apakah sumber bahan-bahan anda?",
    answer: "We source only premium, halal-certified ingredients. Our butter is imported French AOP butter for that perfect pastry lamination, and our stone-ground flour is sourced from certified mills with zero chemical additives.",
    malayAnswer: "Kami hanya menggunakan bahan-bahan premium yang disahkan halal. Mentega kami diimport dari Perancis (mentega AOP Perancis) untuk pelapisan pastri yang sempurna, dan tepung kisar batu kami diperoleh daripada kilang bertauliah tanpa bahan kimia tambahan."
  },
  {
    question: "Are your items prepared fresh daily?",
    malayQuestion: "Adakah produk anda disediakan segar setiap hari?",
    answer: "Absolutely. Our bakers start at 3:00 AM every single morning to ensure that the croissants, sourdoughs, and local bakes are fresh out of the oven when our doors open at 8:00 AM.",
    malayAnswer: "Sudah tentu. Pembakar roti kami memulakan tugas seawal jam 3:00 pagi setiap hari untuk memastikan croissant, roti sourdough, dan pastri tempatan sentiasa segar dari ketuhar apabila kafe kami dibuka pada jam 8:00 pagi."
  },
  {
    question: "Do you offer vegan or gluten-free options?",
    malayQuestion: "Adakah anda menawarkan pilihan vegan atau bebas gluten?",
    answer: "While we have vegetarian-friendly pastries, most of our signature bakes contain gluten and dairy butter (the secret to our flaky pastries!). However, we do offer black coffee brews, plant-based milk alternatives for our espressos, and specific flourless items upon special request.",
    malayAnswer: "Walaupun kami mempunyai pastri yang mesra vegetarian, kebanyakan roti tandatangan kami mengandungi gluten dan mentega tenusu (rahsia pastri rapuh kami!). Bagaimanapun, kami menawarkan kopi hitam, alternatif susu berasaskan tumbuhan untuk espresso kami, dan beberapa menu tanpa gandum atas permintaan khas."
  }
];

interface FAQItemProps {
  key?: any;
  faq: typeof FAQS[0];
  isOpen: boolean;
  onToggle: () => void;
  lang: string;
}

function FAQItem({ faq, isOpen, onToggle, lang }: FAQItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const icon = iconRef.current;
    if (!content) return;

    if (isOpen) {
      gsap.to(content, {
        height: "auto",
        autoAlpha: 1,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto"
      });
      if (icon) {
        gsap.to(icon, {
          rotation: 45,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    } else {
      gsap.to(content, {
        height: 0,
        autoAlpha: 0,
        duration: 0.3,
        ease: "power2.inOut",
        overwrite: "auto"
      });
      if (icon) {
        gsap.to(icon, {
          rotation: 0,
          duration: 0.3,
          ease: "power2.inOut",
          overwrite: "auto"
        });
      }
    }
  }, [isOpen]);

  return (
    <div className="border-b border-brand-cream/60 py-4 last:border-none">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left py-3 font-serif text-base sm:text-lg font-bold text-brand-coffee hover:text-brand-gold transition-colors duration-200 group cursor-pointer focus:outline-none"
      >
        <span>{lang === "ms" ? faq.malayQuestion : faq.question}</span>
        <div ref={iconRef} className="ml-4 flex-shrink-0">
          <Plus className="w-5 h-5 text-brand-gold group-hover:scale-110 transition-transform duration-200" />
        </div>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden h-0 opacity-0"
        style={{ height: 0 }}
      >
        <div className="pt-2 pb-4 text-xs sm:text-sm text-brand-coffee/80 leading-relaxed font-sans max-w-3xl">
          {lang === "ms" ? faq.malayAnswer : faq.answer}
        </div>
      </div>
    </div>
  );
}

interface FAQSectionProps {
  lang: string;
}

function FAQSection({ lang }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq-section" className="py-20 bg-brand-beige/25 border-t border-brand-cream/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
            {lang === "ms" ? "SOALAN LAZIM" : "COMMON QUESTIONS"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-coffee">
            {lang === "ms" ? "Soalan Lazim Tetamu Kami" : "Frequently Asked Questions"}
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
        </div>

        <div className="bg-white rounded-2xl border border-brand-cream/80 p-6 sm:p-8 shadow-sm divide-y divide-brand-cream/40">
          {FAQS.map((faq, idx) => (
            <FAQItem
              key={idx}
              faq={faq}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  className?: string;
  fallbackIcon?: React.ReactNode;
}

function SafeImage({ src, alt, className, fallbackIcon, ...props }: SafeImageProps) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setError(false);
    setLoading(true);
  }, [src]);

  if (error || !src) {
    return (
      <div className={`flex flex-col items-center justify-center bg-brand-cream/40 text-brand-coffee/40 gap-1.5 p-4 select-none ${className}`}>
        {fallbackIcon || <Coffee className="w-8 h-8 text-brand-gold/60" />}
        <span className="text-[10px] font-mono uppercase tracking-wider text-brand-coffee/50 text-center">
          Image Unavailable
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {loading && (
        <div className="absolute inset-0 bg-brand-cream/20 backdrop-blur-[2px] flex items-center justify-center z-10">
          <Coffee className="w-5 h-5 text-brand-gold/40 animate-pulse" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          loading 
            ? 'scale-105 blur-md opacity-40' 
            : 'scale-100 blur-none opacity-100'
        }`}
        onLoad={() => setLoading(false)}
        onError={() => setError(true)}
        referrerPolicy="no-referrer"
        {...props}
      />
    </div>
  );
}

export default function App() {
  // Localization: 'ms' (Malay) or 'en' (English)
  const [lang, setLang] = useState<'ms' | 'en'>('en');

  // Router Location and Navigation Hooks
  const location = useLocation();
  const navigate = useNavigate();

  // Admin states
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return sessionStorage.getItem("kopi_roti_admin_auth") === "true";
  });
  const [adminPinInput, setAdminPinInput] = useState("");
  const [adminLoginError, setAdminLoginError] = useState("");

  // Persistent States for Menu, Gallery and Translations
  const [menuItems, setMenuItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem("kopi_roti_menu_items");
    return saved ? JSON.parse(saved) : FULL_MENU;
  });

  const [galleryItems, setGalleryItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem("kopi_roti_gallery_items");
    return saved ? JSON.parse(saved) : GALLERY_ITEMS;
  });

  const [translations, setTranslations] = useState(() => {
    const saved = localStorage.getItem("kopi_roti_translations");
    return saved ? JSON.parse(saved) : DEFAULT_TRANSLATIONS;
  });

  // Filter state for Menu Catalog
  const [activeMenuCategory, setActiveMenuCategory] = useState<'all' | 'bakery' | 'pastry' | 'espresso' | 'signature'>('all');

  // Modal State for Menu Item Details
  const [selectedMenuItem, setSelectedMenuItem] = useState<Product | null>(null);

  // Form Booking States
  const bookingType = 'table';
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "09:00",
    guests: "2",
    notes: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<any | null>(null);

  // GSAP Refs for Horizontal Scroll Gallery
  const horizontalTriggerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const currentTranslation = translations[lang];

  // GSAP ScrollTrigger Horizontal Pin Implementation
  useLayoutEffect(() => {
    // robust initialization with safety delay to ensure React DOM layout calculations are stable
    const timer = setTimeout(() => {
      if (!horizontalSectionRef.current || !horizontalTriggerRef.current) return;

      const section = horizontalSectionRef.current;
      const trigger = horizontalTriggerRef.current;

      const totalWidth = section.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollAmount = totalWidth - viewportWidth;

      if (scrollAmount <= 0) return;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          section,
          { x: 0 },
          {
            x: -scrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: trigger,
              pin: true,
              scrub: 1.2, // smooth high-fidelity scroll transition
              start: "top top",
              end: () => `+=${scrollAmount}`,
              invalidateOnRefresh: true, // handles screen resize elegantly
            }
          }
        );
      }, horizontalTriggerRef);

      // force recalculation of the scroll positions once initialized
      ScrollTrigger.refresh();

      return () => {
        ctx.revert();
      };
    }, 150); // 150ms safety delay for full layout paint

    return () => clearTimeout(timer);
  }, []);



  // Form input change handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Form Validation and Submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) errors.name = lang === 'ms' ? "Nama penuh diperlukan" : "Full name is required";
    if (!formData.phone.trim()) errors.phone = lang === 'ms' ? "Nombor telefon diperlukan" : "Phone number is required";
    if (!formData.date) errors.date = lang === 'ms' ? "Sila pilih tarikh" : "Please select a date";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable api database request
    setTimeout(() => {
      const generatedCode = "KR-" + Math.floor(100000 + Math.random() * 900000);
      setSubmittedBooking({
        id: generatedCode,
        ...formData,
        bookingType,
        boxPastries: []
      });
      setIsSubmitting(false);
      
      // Scroll to ticket container
      setTimeout(() => {
        const ticketEl = document.getElementById("success-ticket-anchor");
        if (ticketEl) ticketEl.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }, 1200);
  };

  const handleResetBooking = () => {
    setSubmittedBooking(null);
    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "09:00",
      guests: "2",
      notes: ""
    });
  };

  // Navigation Hide/Reveal on Scroll with smooth GSAP animations & velocity-based backdrop blur
  const headerRef = useRef<HTMLElement>(null);
  const isHeaderVisible = useRef(true);
  const lastScrollY = useRef(0);

  // Scroll to Top state and smooth scroll functionality using GSAP
  const scrollTopRef = useRef<HTMLButtonElement>(null);
  const isScrollTopVisible = useRef(false);

  const handleScrollToTop = () => {
    const obj = { y: window.scrollY };
    gsap.to(obj, {
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      onUpdate: () => window.scrollTo(0, obj.y)
    });
  };

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroElement = document.getElementById("hero-section");
      const heroHeight = heroElement ? heroElement.offsetHeight : 500;

      // Calculate scroll velocity (pixel delta)
      const delta = Math.abs(currentScrollY - lastScrollY.current);
      
      // Update blur using GSAP timeline based on scroll velocity
      if (delta > 15) {
        // High scroll velocity: transition up to 24px blur and ease back smoothly to 12px
        const tl = gsap.timeline({ overwrite: "auto" });
        tl.to(header, {
          backdropFilter: "blur(24px)",
          webkitBackdropFilter: "blur(24px)",
          duration: 0.15,
          ease: "power1.out"
        })
        .to(header, {
          backdropFilter: "blur(12px)",
          webkitBackdropFilter: "blur(12px)",
          duration: 0.6,
          ease: "power2.out"
        });
      } else if (delta > 2) {
        // Moderate scroll velocity: transition up to 16px blur and ease back smoothly to 12px
        const tl = gsap.timeline({ overwrite: "auto" });
        tl.to(header, {
          backdropFilter: "blur(16px)",
          webkitBackdropFilter: "blur(16px)",
          duration: 0.1,
          ease: "none"
        })
        .to(header, {
          backdropFilter: "blur(12px)",
          webkitBackdropFilter: "blur(12px)",
          duration: 0.4,
          ease: "power1.out"
        });
      }

      // Only apply hide/reveal past the hero section threshold
      if (currentScrollY > heroHeight) {
        if (currentScrollY > lastScrollY.current) {
          // Scrolling down - hide header smoothly using GSAP
          if (isHeaderVisible.current) {
            isHeaderVisible.current = false;
            gsap.to(header, {
              yPercent: -100,
              autoAlpha: 0,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto"
            });
          }
        } else {
          // Scrolling up - reveal header smoothly using GSAP with a 0.3s slide-in ease-out
          if (!isHeaderVisible.current) {
            isHeaderVisible.current = true;
            gsap.to(header, {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.3,
              ease: "power2.out",
              overwrite: "auto"
            });
          }
        }

        // Show Scroll to Top button past hero section with smooth GSAP bounce/elastic-style entry
        if (!isScrollTopVisible.current) {
          isScrollTopVisible.current = true;
          const btn = scrollTopRef.current;
          if (btn) {
            gsap.to(btn, {
              scale: 1,
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              ease: "back.out(1.7)",
              overwrite: "auto"
            });
          }
        }
      } else {
        // Near top or inside hero - always keep header visible
        if (!isHeaderVisible.current) {
          isHeaderVisible.current = true;
          gsap.to(header, {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto"
          });
        }

        // Hide Scroll to Top button inside/above hero section smoothly
        if (isScrollTopVisible.current) {
          isScrollTopVisible.current = false;
          const btn = scrollTopRef.current;
          if (btn) {
            gsap.to(btn, {
              scale: 0.3,
              autoAlpha: 0,
              y: 20,
              duration: 0.3,
              ease: "power2.in",
              overwrite: "auto"
            });
          }
        }
      }
      
      lastScrollY.current = currentScrollY;
    };

    // Initialize state
    gsap.set(header, { yPercent: 0, autoAlpha: 1, backdropFilter: "blur(12px)", webkitBackdropFilter: "blur(12px)" });
    if (scrollTopRef.current) {
      gsap.set(scrollTopRef.current, { scale: 0.3, autoAlpha: 0, y: 20 });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ==========================================
  // ADMIN PANEL LOGIC & CONFIGURATION STATE
  // ==========================================
  
  // Active Admin Tab: 'menu' | 'gallery' | 'info'
  const [activeAdminTab, setActiveAdminTab] = useState<'menu' | 'gallery' | 'info'>('menu');

  // Form states for adding/editing Menu
  const [editingMenuItemId, setEditingMenuItemId] = useState<string | null>(null);
  const [menuForm, setMenuForm] = useState({
    name: "",
    malayName: "",
    category: "bakery" as 'bakery' | 'espresso' | 'signature' | 'pastry',
    price: 0,
    description: "",
    malayDescription: "",
    image: ""
  });
  const [showMenuForm, setShowMenuForm] = useState(false);

  // Form states for adding/editing Gallery Signatures
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState({
    name: "",
    malayName: "",
    category: "bakery" as 'bakery' | 'espresso' | 'signature' | 'pastry',
    price: 0,
    description: "",
    malayDescription: "",
    image: "",
    tasteNotesStr: "",
    prepTime: ""
  });
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [menuDragActive, setMenuDragActive] = useState(false);
  const [galleryDragActive, setGalleryDragActive] = useState(false);

  const handleImageUpload = (file: File, callback: (base64: string) => void) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert(lang === 'ms' ? "Sila pilih fail gambar sahaja!" : "Please select image files only!");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      alert(lang === 'ms' ? "Gambar terlalu besar! Sila hadkan bawah 1.5MB." : "Image too large! Please limit to under 1.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Admin Login PIN check
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPinInput === "admin123" || adminPinInput === "1234") {
      setIsAdminLoggedIn(true);
      sessionStorage.setItem("kopi_roti_admin_auth", "true");
      setAdminPinInput("");
      setAdminLoginError("");
    } else {
      setAdminLoginError(lang === 'ms' ? "PIN salah! Cuba 'admin123'." : "Incorrect PIN! Try 'admin123'.");
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    sessionStorage.removeItem("kopi_roti_admin_auth");
  };

  // Menu Item Operations
  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.malayName || menuForm.price <= 0) {
      alert(lang === 'ms' ? "Sila isi semua medan wajib!" : "Please fill in all required fields!");
      return;
    }

    let updatedList: Product[];
    if (editingMenuItemId) {
      updatedList = menuItems.map(item => 
        item.id === editingMenuItemId ? { ...item, ...menuForm, id: editingMenuItemId } : item
      );
    } else {
      const newItem: Product = {
        id: "m-" + Date.now(),
        ...menuForm
      };
      updatedList = [...menuItems, newItem];
    }

    setMenuItems(updatedList);
    localStorage.setItem("kopi_roti_menu_items", JSON.stringify(updatedList));
    
    // Reset form
    setMenuForm({
      name: "",
      malayName: "",
      category: "bakery",
      price: 0,
      description: "",
      malayDescription: "",
      image: ""
    });
    setEditingMenuItemId(null);
    setShowMenuForm(false);
  };

  const handleEditMenuItem = (item: Product) => {
    setEditingMenuItemId(item.id);
    setMenuForm({
      name: item.name,
      malayName: item.malayName,
      category: item.category as 'bakery' | 'espresso' | 'signature' | 'pastry',
      price: item.price,
      description: item.description,
      malayDescription: item.malayDescription,
      image: item.image
    });
    setShowMenuForm(true);
  };

  const handleDeleteMenuItem = (id: string) => {
    if (window.confirm(lang === 'ms' ? "Adakah anda pasti mahu memadam hidangan ini?" : "Are you sure you want to delete this menu item?")) {
      const updated = menuItems.filter(item => item.id !== id);
      setMenuItems(updated);
      localStorage.setItem("kopi_roti_menu_items", JSON.stringify(updated));
    }
  };

  // Gallery Item Operations
  const handleSaveGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.name || !galleryForm.malayName || galleryForm.price <= 0) {
      alert(lang === 'ms' ? "Sila isi semua medan wajib!" : "Please fill in all required fields!");
      return;
    }

    const tNotes = galleryForm.tasteNotesStr.split(",").map(s => s.trim()).filter(Boolean);

    let updatedList: Product[];
    if (editingGalleryId) {
      updatedList = galleryItems.map(item => 
        item.id === editingGalleryId ? { 
          ...item, 
          ...galleryForm, 
          tasteNotes: tNotes, 
          id: editingGalleryId 
        } : item
      );
    } else {
      const newItem: Product = {
        id: "gal-" + Date.now(),
        ...galleryForm,
        tasteNotes: tNotes
      };
      updatedList = [...galleryItems, newItem];
    }

    setGalleryItems(updatedList);
    localStorage.setItem("kopi_roti_gallery_items", JSON.stringify(updatedList));

    // Reset form
    setGalleryForm({
      name: "",
      malayName: "",
      category: "bakery",
      price: 0,
      description: "",
      malayDescription: "",
      image: "",
      tasteNotesStr: "",
      prepTime: ""
    });
    setEditingGalleryId(null);
    setShowGalleryForm(false);
  };

  const handleEditGalleryItem = (item: Product) => {
    setEditingGalleryId(item.id);
    setGalleryForm({
      name: item.name,
      malayName: item.malayName,
      category: item.category as 'bakery' | 'espresso' | 'signature' | 'pastry',
      price: item.price,
      description: item.description,
      malayDescription: item.malayDescription,
      image: item.image,
      tasteNotesStr: item.tasteNotes ? item.tasteNotes.join(", ") : "",
      prepTime: item.prepTime || ""
    });
    setShowGalleryForm(true);
  };

  const handleDeleteGalleryItem = (id: string) => {
    if (window.confirm(lang === 'ms' ? "Adakah anda pasti mahu memadam tandatangan ini?" : "Are you sure you want to delete this signature item?")) {
      const updated = galleryItems.filter(item => item.id !== id);
      setGalleryItems(updated);
      localStorage.setItem("kopi_roti_gallery_items", JSON.stringify(updated));
    }
  };

  // Info Translations Operations
  const handleUpdateTranslation = (langCode: 'ms' | 'en', key: string, value: string) => {
    setTranslations(prev => {
      const updated = {
        ...prev,
        [langCode]: {
          ...prev[langCode],
          [key]: value
        }
      };
      localStorage.setItem("kopi_roti_translations", JSON.stringify(updated));
      return updated;
    });
  };

  const handleResetToDefaults = () => {
    if (window.confirm(lang === 'ms' ? "Adakah anda mahu mengembalikan semua menu dan maklumat kedai ke tetapan asal?" : "Do you want to restore all menus and store information back to default settings?")) {
      setMenuItems(FULL_MENU);
      setGalleryItems(GALLERY_ITEMS);
      setTranslations(DEFAULT_TRANSLATIONS);
      localStorage.removeItem("kopi_roti_menu_items");
      localStorage.removeItem("kopi_roti_gallery_items");
      localStorage.removeItem("kopi_roti_translations");
      alert(lang === 'ms' ? "Semua maklumat dikembalikan ke asal!" : "All details restored to default!");
    }
  };

  // Path interception for /admin
  if (location.pathname === "/admin") {
    if (!isAdminLoggedIn) {
      return (
        <div className="min-h-screen bg-brand-beige flex items-center justify-center p-4 selection:bg-brand-gold/30 antialiased">
          <div className="w-full max-w-md bg-white border border-brand-cream rounded-2xl shadow-xl overflow-hidden p-6 sm:p-8 space-y-6 animate-fade-in">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-brand-coffee text-brand-cream rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                <Coffee className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-coffee">
                {lang === 'ms' ? 'Portal Pentadbir ILRKSY Cafe' : 'ILRKSY Cafe Admin Portal'}
              </h2>
              <p className="text-xs text-brand-coffee/60">
                {lang === 'ms' ? 'Sila masukkan PIN keselamatan untuk menguruskan kedai.' : 'Enter the security PIN to manage store configuration.'}
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest font-bold text-brand-coffee/60 mb-1.5">
                  {lang === 'ms' ? 'PIN Keselamatan' : 'Security PIN'}
                </label>
                <input
                  type="password"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="e.g. admin123"
                  className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige/10 font-mono text-sm text-center text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold"
                  autoFocus
                />
                {adminLoginError && (
                  <p className="text-[11px] text-red-600 font-mono mt-1.5 text-center">{adminLoginError}</p>
                )}
                <p className="text-[10px] text-brand-coffee/40 font-mono mt-2 text-center">
                  {lang === 'ms' ? 'PIN Lalai: admin123' : 'Default PIN: admin123'}
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-coffee hover:bg-brand-gold text-brand-cream hover:text-brand-coffee font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
              >
                {lang === 'ms' ? 'Log Masuk Pentadbir' : 'Admin Sign In'}
              </button>
            </form>

            <div className="pt-4 border-t border-brand-cream/60 flex items-center justify-between">
              <button
                onClick={() => setLang(lang === 'ms' ? 'en' : 'ms')}
                className="text-xs font-mono font-medium text-brand-gold hover:text-brand-coffee flex items-center gap-1 cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5" />
                {lang === 'ms' ? 'English (EN)' : 'Bahasa Melayu (MS)'}
              </button>

              <button
                onClick={() => navigate("/")}
                className="text-xs font-mono font-medium text-brand-coffee hover:text-brand-gold flex items-center gap-1 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                {lang === 'ms' ? 'Balik ke Kedai' : 'Back to Store'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-brand-beige font-sans selection:bg-brand-gold/30 antialiased">
        {/* Admin Navigation */}
        <header className="bg-brand-espresso text-brand-cream shadow-md py-4 px-4 sm:px-6 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-brand-gold text-brand-espresso rounded-full flex items-center justify-center font-serif font-bold text-lg">
                <Coffee className="w-5 h-5 text-brand-espresso" />
              </div>
              <div>
                <h1 className="font-serif text-lg font-bold tracking-tight text-white leading-none">
                  ILRKSY Cafe Admin
                </h1>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold/80 block mt-1">
                  {lang === 'ms' ? 'Panel Pengurusan Kedai' : 'Store Management Dashboard'}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Language Selector */}
              <button
                onClick={() => setLang(lang === 'ms' ? 'en' : 'ms')}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-full border border-brand-cream/25 text-xs font-mono text-brand-cream hover:bg-brand-cream/10 transition-all cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{lang === 'ms' ? 'EN' : 'MS'}</span>
              </button>

              {/* View Store storefront link */}
              <button
                onClick={() => navigate("/")}
                className="px-3.5 py-1.5 bg-brand-gold text-brand-espresso hover:bg-brand-cream hover:text-brand-espresso rounded-full text-xs font-mono font-bold tracking-wider transition-all cursor-pointer"
              >
                {lang === 'ms' ? 'Lihat Kedai' : 'View Store'}
              </button>

              {/* Log out */}
              <button
                onClick={handleAdminLogout}
                className="p-1.5 hover:bg-red-950 hover:text-red-300 rounded-full text-brand-cream/70 transition-all cursor-pointer"
                title={lang === 'ms' ? 'Log Keluar' : 'Sign Out'}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
          {/* Dashboard Summary Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-brand-cream rounded-xl p-4 flex items-center space-x-4 shadow-sm">
              <div className="w-10 h-10 bg-brand-gold/15 text-brand-gold rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase text-brand-coffee/50">
                  {lang === 'ms' ? 'Jumlah Hidangan Menu' : 'Total Menu Items'}
                </span>
                <span className="text-xl font-serif font-bold text-brand-coffee">{menuItems.length}</span>
              </div>
            </div>

            <div className="bg-white border border-brand-cream rounded-xl p-4 flex items-center space-x-4 shadow-sm">
              <div className="w-10 h-10 bg-brand-coffee/10 text-brand-coffee rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase text-brand-coffee/50">
                  {lang === 'ms' ? 'Koleksi Tandatangan' : 'Signature Collection'}
                </span>
                <span className="text-xl font-serif font-bold text-brand-coffee">{galleryItems.length}</span>
              </div>
            </div>

            <div className="bg-white border border-brand-cream rounded-xl p-4 flex items-center space-x-4 shadow-sm">
              <div className="w-10 h-10 bg-green-50 text-green-700 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase text-brand-coffee/50">
                  {lang === 'ms' ? 'Sistem Penyimpanan' : 'Storage Engine'}
                </span>
                <span className="text-xs font-mono font-bold text-green-700">LOCALSTORAGE (ACTIVE)</span>
              </div>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="border-b border-brand-cream/80 flex space-x-4 overflow-x-auto pb-1">
            <button
              onClick={() => { setActiveAdminTab('menu'); setShowMenuForm(false); }}
              className={`pb-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer shrink-0 ${
                activeAdminTab === 'menu' 
                  ? 'border-brand-coffee text-brand-coffee' 
                  : 'border-transparent text-brand-coffee/50 hover:text-brand-coffee'
              }`}
            >
              {lang === 'ms' ? 'Katalog Menu' : 'Menu Catalog'}
            </button>
            <button
              onClick={() => { setActiveAdminTab('gallery'); setShowGalleryForm(false); }}
              className={`pb-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer shrink-0 ${
                activeAdminTab === 'gallery' 
                  ? 'border-brand-coffee text-brand-coffee' 
                  : 'border-transparent text-brand-coffee/50 hover:text-brand-coffee'
              }`}
            >
              {lang === 'ms' ? 'Koleksi Tandatangan' : 'Signatures'}
            </button>
            <button
              onClick={() => setActiveAdminTab('info')}
              className={`pb-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer shrink-0 ${
                activeAdminTab === 'info' 
                  ? 'border-brand-coffee text-brand-coffee' 
                  : 'border-transparent text-brand-coffee/50 hover:text-brand-coffee'
              }`}
            >
              {lang === 'ms' ? 'Informasi & Teks' : 'Store Info'}
            </button>
          </div>

          {/* ===================================== TAB 1: MENU CATALOG ===================================== */}
          {activeAdminTab === 'menu' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand-coffee">
                    {lang === 'ms' ? 'Senarai Katalog Menu' : 'Complete Menu Catalog'}
                  </h2>
                  <p className="text-xs text-brand-coffee/60">
                    {lang === 'ms' ? 'Tambah, sunting atau padam hidangan yang dipaparkan dalam menu utama.' : 'Add, edit or delete pastries, coffees, and bread loaves from the public menu.'}
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingMenuItemId(null);
                      setMenuForm({
                        name: "",
                        malayName: "",
                        category: "bakery",
                        price: 0,
                        description: "",
                        malayDescription: "",
                        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop"
                      });
                      setShowMenuForm(!showMenuForm);
                    }}
                    className="px-4 py-2 bg-brand-coffee hover:bg-brand-gold text-brand-cream hover:text-brand-coffee text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {lang === 'ms' ? 'Tambah Hidangan Baru' : 'Add New Item'}
                  </button>

                  <button
                    onClick={handleResetToDefaults}
                    className="px-4 py-2 border border-brand-cream hover:bg-red-50 text-brand-coffee hover:text-red-700 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    title={lang === 'ms' ? 'Tetapkan Semula Semua' : 'Reset Everything to Default'}
                  >
                    <Undo className="w-4 h-4" />
                    {lang === 'ms' ? 'Asal' : 'Reset defaults'}
                  </button>
                </div>
              </div>

              {/* Menu Form Accordion/Overlay */}
              {showMenuForm && (
                <div className="bg-white border border-brand-cream/80 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="font-serif text-base font-bold text-brand-coffee border-b border-brand-cream/60 pb-2">
                    {editingMenuItemId ? (lang === 'ms' ? 'Sunting Hidangan Menu' : 'Edit Menu Item') : (lang === 'ms' ? 'Tambah Hidangan Baru' : 'Create New Menu Item')}
                  </h3>

                  <form onSubmit={handleSaveMenuItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Nama Hidangan (Inggeris) *' : 'Item Name (English) *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={menuForm.name}
                        onChange={(e) => setMenuForm({...menuForm, name: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Traditional Sourdough Loaf"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Nama Hidangan (Melayu) *' : 'Item Name (Malay) *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={menuForm.malayName}
                        onChange={(e) => setMenuForm({...menuForm, malayName: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Roti Sourdough Tradisional"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Kategori *' : 'Category *'}
                      </label>
                      <select
                        value={menuForm.category}
                        onChange={(e) => setMenuForm({...menuForm, category: e.target.value as any})}
                        className="w-full px-3 py-2 border border-brand-cream bg-white rounded-lg text-sm focus:outline-none"
                      >
                        <option value="bakery">{lang === 'ms' ? 'Sourdough & Roti' : 'Sourdough & Loaves'}</option>
                        <option value="pastry">{lang === 'ms' ? 'Pastri Berlapis' : 'Laminated Pastries'}</option>
                        <option value="espresso">{lang === 'ms' ? 'Kopi Klasik' : 'Classic Espresso'}</option>
                        <option value="signature">{lang === 'ms' ? 'Minuman Tandatangan' : 'Signature Drinks'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Harga (RM) *' : 'Price (RM) *'}
                      </label>
                      <input
                        type="number"
                        step="0.05"
                        required
                        min="0"
                        value={menuForm.price || ""}
                        onChange={(e) => setMenuForm({...menuForm, price: parseFloat(e.target.value) || 0})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. 14.90"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60">
                        {lang === 'ms' ? 'Gambar Hidangan (Seret Roda/Fail atau Masuk URL) *' : 'Item Image (Drag File or Enter URL) *'}
                      </label>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Drag and Drop area */}
                        <div
                          id="menu-drag-drop-zone"
                          className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[110px] ${
                            menuDragActive 
                              ? 'border-brand-gold bg-brand-gold/10' 
                              : 'border-brand-cream bg-brand-beige/5 hover:border-brand-coffee/40'
                          }`}
                          onDragOver={(e) => { e.preventDefault(); setMenuDragActive(true); }}
                          onDragLeave={() => setMenuDragActive(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setMenuDragActive(false);
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              handleImageUpload(e.dataTransfer.files[0], (b64) => setMenuForm({...menuForm, image: b64}));
                            }
                          }}
                          onClick={() => document.getElementById('menu-image-file-input')?.click()}
                        >
                          <input
                            id="menu-image-file-input"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleImageUpload(e.target.files[0], (b64) => setMenuForm({...menuForm, image: b64}));
                              }
                            }}
                          />
                          <Sparkles className="w-5 h-5 text-brand-gold mb-1 animate-pulse" />
                          <span className="text-xs font-bold text-brand-coffee font-sans block mb-0.5">
                            {lang === 'ms' ? 'Seret & Lepas atau Klik' : 'Drag & Drop or Click to Select'}
                          </span>
                          <span className="text-[9px] text-brand-coffee/50 font-mono">
                            {lang === 'ms' ? 'PNG, JPG (Maks 1.5MB)' : 'PNG, JPG formats (Max 1.5MB)'}
                          </span>
                        </div>

                        {/* URL paste and preview */}
                        <div className="flex flex-col justify-between space-y-2">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-mono tracking-wider text-brand-coffee/50 block">
                              {lang === 'ms' ? 'Atau masukkan pautan gambar URL:' : 'Or enter an image URL directly:'}
                            </span>
                            <input
                              id="menu-image-url-input"
                              type="url"
                              value={menuForm.image}
                              onChange={(e) => setMenuForm({...menuForm, image: e.target.value})}
                              className="w-full px-3 py-2 border border-brand-cream bg-white rounded-lg text-xs focus:outline-none font-mono"
                              placeholder="https://images.unsplash.com/..."
                            />
                          </div>

                          {menuForm.image && (
                            <div className="flex items-center space-x-3 p-2 bg-brand-cream/30 border border-brand-cream/60 rounded-xl">
                              <SafeImage 
                                src={menuForm.image} 
                                alt="Preview" 
                                className="w-12 h-12 object-cover rounded-lg border border-brand-cream bg-white"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-mono text-brand-coffee/70 block truncate">
                                  {menuForm.image.startsWith('data:') ? 'uploaded_base64_image.png' : menuForm.image}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setMenuForm({...menuForm, image: ""})}
                                  className="text-[10px] text-red-600 hover:underline font-bold"
                                >
                                  {lang === 'ms' ? 'Padam Gambar' : 'Remove Image'}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Penerangan (Inggeris)' : 'Description (English)'}
                      </label>
                      <textarea
                        value={menuForm.description}
                        onChange={(e) => setMenuForm({...menuForm, description: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        rows={3}
                        placeholder="Crisp sourdough with airy crumb..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Penerangan (Melayu)' : 'Description (Malay)'}
                      </label>
                      <textarea
                        value={menuForm.malayDescription}
                        onChange={(e) => setMenuForm({...menuForm, malayDescription: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        rows={3}
                        placeholder="Sourdough rangup dengan sarang roti berongga..."
                      />
                    </div>

                    <div className="md:col-span-2 flex justify-end space-x-2 pt-2 border-t border-brand-cream/60">
                      <button
                        type="button"
                        onClick={() => setShowMenuForm(false)}
                        className="px-4 py-2 border border-brand-cream hover:bg-brand-cream/40 text-brand-coffee text-xs font-mono font-bold uppercase rounded-lg transition-all cursor-pointer"
                      >
                        {lang === 'ms' ? 'Batal' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-brand-coffee hover:bg-brand-gold text-brand-cream hover:text-brand-coffee text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {lang === 'ms' ? 'Simpan Hidangan' : 'Save Item'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Items Grid */}
              <div className="bg-white border border-brand-cream rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-beige/40 text-brand-coffee/70 font-mono text-[10px] uppercase border-b border-brand-cream">
                        <th className="py-3 px-4">{lang === 'ms' ? 'Gambar' : 'Image'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Nama Hidangan' : 'Name'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Kategori' : 'Category'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Harga' : 'Price'}</th>
                        <th className="py-3 px-4 text-right">{lang === 'ms' ? 'Tindakan' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-cream/40 text-xs sm:text-sm text-brand-coffee">
                      {menuItems.map(item => (
                        <tr key={item.id} className="hover:bg-brand-cream/15 transition-colors">
                          <td className="py-3 px-4">
                            <SafeImage 
                              src={item.image} 
                              alt={item.name} 
                              className="w-10 h-10 object-cover rounded-lg border border-brand-cream/80" 
                            />
                          </td>
                          <td className="py-3 px-4 font-serif">
                            <span className="font-bold block text-sm">{item.name}</span>
                            <span className="text-xs text-brand-coffee/60 italic block">{item.malayName}</span>
                          </td>
                          <td className="py-3 px-4 font-mono text-[10px] text-brand-gold uppercase">
                            {item.category}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-sm">
                            RM {item.price.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => handleEditMenuItem(item)}
                                className="p-1.5 hover:bg-brand-gold/25 text-brand-coffee rounded-lg transition-colors cursor-pointer"
                                title={lang === 'ms' ? 'Sunting' : 'Edit'}
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteMenuItem(item.id)}
                                className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                                title={lang === 'ms' ? 'Padam' : 'Delete'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================== TAB 2: SIGNATURE ITEMS ===================================== */}
          {activeAdminTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand-coffee">
                    {lang === 'ms' ? 'Senarai Koleksi Tandatangan' : 'Signature Collection'}
                  </h2>
                  <p className="text-xs text-brand-coffee/60">
                    {lang === 'ms' ? 'Tambah, sunting atau padam pastri premium yang dipaparkan dalam bahagian galeri melintang.' : 'Manage premium pastries featured in the sticky horizontal scrolling showcase gallery.'}
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingGalleryId(null);
                      setGalleryForm({
                        name: "",
                        malayName: "",
                        category: "pastry",
                        price: 0,
                        description: "",
                        malayDescription: "",
                        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop",
                        tasteNotesStr: "Crisp, Flaky, Butter",
                        prepTime: "Baked Fresh 5 AM"
                      });
                      setShowGalleryForm(!showGalleryForm);
                    }}
                    className="px-4 py-2 bg-brand-coffee hover:bg-brand-gold text-brand-cream hover:text-brand-coffee text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {lang === 'ms' ? 'Tambah Tandatangan Baru' : 'Add Signature'}
                  </button>
                  <button
                    onClick={handleResetToDefaults}
                    className="px-4 py-2 border border-brand-cream hover:bg-red-50 text-brand-coffee hover:text-red-700 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    title={lang === 'ms' ? 'Tetapkan Semula Semua' : 'Reset Everything to Default'}
                  >
                    <Undo className="w-4 h-4" />
                    {lang === 'ms' ? 'Asal' : 'Reset defaults'}
                  </button>
                </div>
              </div>

              {/* Gallery Form overlay */}
              {showGalleryForm && (
                <div className="bg-white border border-brand-cream/80 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="font-serif text-base font-bold text-brand-coffee border-b border-brand-cream/60 pb-2">
                    {editingGalleryId ? (lang === 'ms' ? 'Sunting Tandatangan' : 'Edit Signature Item') : (lang === 'ms' ? 'Tambah Tandatangan Baru' : 'Create New Signature')}
                  </h3>

                  <form onSubmit={handleSaveGalleryItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Nama Tandatangan (Inggeris) *' : 'Signature Name (English) *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={galleryForm.name}
                        onChange={(e) => setGalleryForm({...galleryForm, name: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Classic Almond Croissant"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Nama Tandatangan (Melayu) *' : 'Signature Name (Malay) *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={galleryForm.malayName}
                        onChange={(e) => setGalleryForm({...galleryForm, malayName: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Kroisan Badam Klasik"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Waktu Penyediaan *' : 'Preparation Tag *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={galleryForm.prepTime}
                        onChange={(e) => setGalleryForm({...galleryForm, prepTime: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Baked Fresh 6 AM"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Harga (RM) *' : 'Price (RM) *'}
                      </label>
                      <input
                        type="number"
                        step="0.05"
                        required
                        min="0"
                        value={galleryForm.price || ""}
                        onChange={(e) => setGalleryForm({...galleryForm, price: parseFloat(e.target.value) || 0})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. 12.00"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60">
                        {lang === 'ms' ? 'Gambar Tandatangan (Seret Roda/Fail atau Masuk URL) *' : 'Signature Image (Drag File or Enter URL) *'}
                      </label>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Drag and Drop area */}
                        <div
                          id="gallery-drag-drop-zone"
                          className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[110px] ${
                            galleryDragActive 
                              ? 'border-brand-gold bg-brand-gold/10' 
                              : 'border-brand-cream bg-brand-beige/5 hover:border-brand-coffee/40'
                          }`}
                          onDragOver={(e) => { e.preventDefault(); setGalleryDragActive(true); }}
                          onDragLeave={() => setGalleryDragActive(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setGalleryDragActive(false);
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              handleImageUpload(e.dataTransfer.files[0], (b64) => setGalleryForm({...galleryForm, image: b64}));
                            }
                          }}
                          onClick={() => document.getElementById('gallery-image-file-input')?.click()}
                        >
                          <input
                            id="gallery-image-file-input"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleImageUpload(e.target.files[0], (b64) => setGalleryForm({...galleryForm, image: b64}));
                              }
                            }}
                          />
                          <Sparkles className="w-5 h-5 text-brand-gold mb-1 animate-pulse" />
                          <span className="text-xs font-bold text-brand-coffee font-sans block mb-0.5">
                            {lang === 'ms' ? 'Seret & Lepas atau Klik' : 'Drag & Drop or Click to Select'}
                          </span>
                          <span className="text-[9px] text-brand-coffee/50 font-mono">
                            {lang === 'ms' ? 'PNG, JPG (Maks 1.5MB)' : 'PNG, JPG formats (Max 1.5MB)'}
                          </span>
                        </div>

                        {/* URL paste and preview */}
                        <div className="flex flex-col justify-between space-y-2">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-mono tracking-wider text-brand-coffee/50 block">
                              {lang === 'ms' ? 'Atau masukkan pautan gambar URL:' : 'Or enter an image URL directly:'}
                            </span>
                            <input
                              id="gallery-image-url-input"
                              type="url"
                              value={galleryForm.image}
                              onChange={(e) => setGalleryForm({...galleryForm, image: e.target.value})}
                              className="w-full px-3 py-2 border border-brand-cream bg-white rounded-lg text-xs focus:outline-none font-mono"
                              placeholder="https://images.unsplash.com/..."
                            />
                          </div>

                          {galleryForm.image && (
                            <div className="flex items-center space-x-3 p-2 bg-brand-cream/30 border border-brand-cream/60 rounded-xl">
                              <SafeImage 
                                src={galleryForm.image} 
                                alt="Preview" 
                                className="w-12 h-12 object-cover rounded-lg border border-brand-cream bg-white"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-mono text-brand-coffee/70 block truncate">
                                  {galleryForm.image.startsWith('data:') ? 'uploaded_base64_image.png' : galleryForm.image}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setGalleryForm({...galleryForm, image: ""})}
                                  className="text-[10px] text-red-600 hover:underline font-bold"
                                >
                                  {lang === 'ms' ? 'Padam Gambar' : 'Remove Image'}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Nota Rasa (diasingkan dengan koma)' : 'Taste Notes (comma separated)'}
                      </label>
                      <input
                        type="text"
                        value={galleryForm.tasteNotesStr}
                        onChange={(e) => setGalleryForm({...galleryForm, tasteNotesStr: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        placeholder="e.g. Flaky, Buttery, Sweet Sliced Almonds"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Penerangan (Inggeris)' : 'Description (English)'}
                      </label>
                      <textarea
                        value={galleryForm.description}
                        onChange={(e) => setGalleryForm({...galleryForm, description: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        rows={3}
                        placeholder="Filled with handcrafted rich frangipane..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        {lang === 'ms' ? 'Penerangan (Melayu)' : 'Description (Malay)'}
                      </label>
                      <textarea
                        value={galleryForm.malayDescription}
                        onChange={(e) => setGalleryForm({...galleryForm, malayDescription: e.target.value})}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/10 rounded-lg text-sm focus:outline-none"
                        rows={3}
                        placeholder="Diisi dengan inti frangipane manis berkrim..."
                      />
                    </div>

                    <div className="md:col-span-2 flex justify-end space-x-2 pt-2 border-t border-brand-cream/60">
                      <button
                        type="button"
                        onClick={() => setShowGalleryForm(false)}
                        className="px-4 py-2 border border-brand-cream hover:bg-brand-cream/40 text-brand-coffee text-xs font-mono font-bold uppercase rounded-lg transition-all cursor-pointer"
                      >
                        {lang === 'ms' ? 'Batal' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-brand-coffee hover:bg-brand-gold text-brand-cream hover:text-brand-coffee text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {lang === 'ms' ? 'Simpan Tandatangan' : 'Save Signature'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Signature Items list */}
              <div className="bg-white border border-brand-cream rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-beige/40 text-brand-coffee/70 font-mono text-[10px] uppercase border-b border-brand-cream">
                        <th className="py-3 px-4">{lang === 'ms' ? 'Gambar' : 'Image'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Nama Tandatangan' : 'Name'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Penyediaan' : 'Preparation'}</th>
                        <th className="py-3 px-4">{lang === 'ms' ? 'Harga' : 'Price'}</th>
                        <th className="py-3 px-4 text-right">{lang === 'ms' ? 'Tindakan' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-cream/40 text-xs sm:text-sm text-brand-coffee">
                      {galleryItems.map(item => (
                        <tr key={item.id} className="hover:bg-brand-cream/15 transition-colors">
                          <td className="py-3 px-4">
                            <SafeImage 
                              src={item.image} 
                              alt={item.name} 
                              className="w-10 h-10 object-cover rounded-lg border border-brand-cream/80" 
                            />
                          </td>
                          <td className="py-3 px-4 font-serif">
                            <span className="font-bold block text-sm">{item.name}</span>
                            <span className="text-xs text-brand-coffee/60 italic block">{item.malayName}</span>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-brand-gold">
                            {item.prepTime || "Baked Fresh"}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-sm">
                            RM {item.price.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => handleEditGalleryItem(item)}
                                className="p-1.5 hover:bg-brand-gold/25 text-brand-coffee rounded-lg transition-colors cursor-pointer"
                                title={lang === 'ms' ? 'Sunting' : 'Edit'}
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteGalleryItem(item.id)}
                                className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                                title={lang === 'ms' ? 'Padam' : 'Delete'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================== TAB 3: TRANSLATIONS & INFORMATION ===================================== */}
          {activeAdminTab === 'info' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-coffee">
                  {lang === 'ms' ? 'Kemaskini Informasi Kedai & Teks Bilingual' : 'Bilingual Information & Translation Settings'}
                </h2>
                <p className="text-xs text-brand-coffee/60">
                  {lang === 'ms' ? 'Ubah tajuk utama, slogan, pengumuman, dan penerangan tentang kedai anda di bawah.' : 'Modify headlines, subheaders, active announcements, and general descriptions dynamically.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* MALAY TRANSLATIONS PANEL */}
                <div className="bg-white border border-brand-cream rounded-2xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center space-x-2 border-b border-brand-cream/60 pb-2">
                    <span className="text-sm font-mono font-bold uppercase tracking-wider text-brand-coffee">
                      Bahasa Melayu (MS)
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Pengumuman Banner (Announcement)
                      </label>
                      <input
                        type="text"
                        value={translations.ms.announcement}
                        onChange={(e) => handleUpdateTranslation('ms', 'announcement', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                          Nama Kedai (Brand Name)
                        </label>
                        <input
                          type="text"
                          value={translations.ms.brandName}
                          onChange={(e) => handleUpdateTranslation('ms', 'brandName', e.target.value)}
                          className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                          Slogan Jenama (Tagline)
                        </label>
                        <input
                          type="text"
                          value={translations.ms.tagline}
                          onChange={(e) => handleUpdateTranslation('ms', 'tagline', e.target.value)}
                          className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Tajuk Utama (Hero Title)
                      </label>
                      <input
                        type="text"
                        value={translations.ms.heroTitle}
                        onChange={(e) => handleUpdateTranslation('ms', 'heroTitle', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Sub-Penerangan Utama (Hero Subtitle)
                      </label>
                      <textarea
                        value={translations.ms.heroSub}
                        onChange={(e) => handleUpdateTranslation('ms', 'heroSub', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        rows={2}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Kisah Roti 1 (Story Paragraph 1)
                      </label>
                      <textarea
                        value={translations.ms.storyP1}
                        onChange={(e) => handleUpdateTranslation('ms', 'storyP1', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Kisah Roti 2 (Story Paragraph 2)
                      </label>
                      <textarea
                        value={translations.ms.storyP2}
                        onChange={(e) => handleUpdateTranslation('ms', 'storyP2', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Penerangan Footer (Footer Description)
                      </label>
                      <textarea
                        value={translations.ms.footerDesc}
                        onChange={(e) => handleUpdateTranslation('ms', 'footerDesc', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* ENGLISH TRANSLATIONS PANEL */}
                <div className="bg-white border border-brand-cream rounded-2xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center space-x-2 border-b border-brand-cream/60 pb-2">
                    <span className="text-sm font-mono font-bold uppercase tracking-wider text-brand-coffee">
                      English (EN)
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Announcement Banner
                      </label>
                      <input
                        type="text"
                        value={translations.en.announcement}
                        onChange={(e) => handleUpdateTranslation('en', 'announcement', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                          Brand Name
                        </label>
                        <input
                          type="text"
                          value={translations.en.brandName}
                          onChange={(e) => handleUpdateTranslation('en', 'brandName', e.target.value)}
                          className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                          Tagline
                        </label>
                        <input
                          type="text"
                          value={translations.en.tagline}
                          onChange={(e) => handleUpdateTranslation('en', 'tagline', e.target.value)}
                          className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Hero Title
                      </label>
                      <input
                        type="text"
                        value={translations.en.heroTitle}
                        onChange={(e) => handleUpdateTranslation('en', 'heroTitle', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Hero Subtitle
                      </label>
                      <textarea
                        value={translations.en.heroSub}
                        onChange={(e) => handleUpdateTranslation('en', 'heroSub', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none"
                        rows={2}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Story Paragraph 1
                      </label>
                      <textarea
                        value={translations.en.storyP1}
                        onChange={(e) => handleUpdateTranslation('en', 'storyP1', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Story Paragraph 2
                      </label>
                      <textarea
                        value={translations.en.storyP2}
                        onChange={(e) => handleUpdateTranslation('en', 'storyP2', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-brand-coffee/60 mb-1">
                        Footer Description
                      </label>
                      <textarea
                        value={translations.en.footerDesc}
                        onChange={(e) => handleUpdateTranslation('en', 'footerDesc', e.target.value)}
                        className="w-full px-3 py-2 border border-brand-cream bg-brand-beige/5 rounded-lg text-sm focus:outline-none text-xs"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Reset defaults button in footer of info tab */}
              <div className="bg-white border border-brand-cream/80 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-brand-coffee/60 font-mono">
                  {lang === 'ms' ? 'Kembali ke tetapan asal kilang jika perlu.' : 'Reset back to factory defaults if necessary.'}
                </span>
                <button
                  onClick={handleResetToDefaults}
                  className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Undo className="w-3.5 h-3.5" />
                  {lang === 'ms' ? 'Kembalikan Semua Ke Asal' : 'Restore Store Defaults'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // Filter menu catalog
  const filteredMenuItems = activeMenuCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeMenuCategory);

  return (
    <div className="min-h-screen bg-brand-beige font-sans selection:bg-brand-gold/30 antialiased overflow-x-hidden">
      
      {/* 1. Announcement Banner */}
      <div className="bg-brand-espresso text-brand-cream py-2.5 px-4 text-center text-xs tracking-wider font-mono select-none">
        {currentTranslation.announcement}
      </div>

      {/* 2. Header / Navigation with PillNav */}
      <header ref={headerRef} className="sticky top-0 z-[1000] bg-brand-beige/80 backdrop-blur-md border-b border-brand-cream/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <a href="#hero-section" className="hidden sm:flex flex-col shrink-0 group">
            <span className="font-serif text-base font-bold tracking-tight text-brand-coffee block leading-none">
              {currentTranslation.brandName}
            </span>
            <span className="text-[8px] uppercase font-mono tracking-widest text-brand-gold block mt-0.5">
              {currentTranslation.tagline}
            </span>
          </a>

          {/* Centered Pill Navigation Component */}
          <div className="flex-grow max-w-2xl">
            <PillNav
              logo={<Coffee className="w-4 h-4 text-brand-beige" />}
              logoAlt="Kopi & Roti"
              items={[
                { label: currentTranslation.navHome, href: "#hero-section" },
                { label: currentTranslation.navAbout, href: "#about-section" },
                { label: currentTranslation.navGallery, href: "#gallery-trigger" },
                { label: currentTranslation.navMenu, href: "#menu-section" },
                { label: currentTranslation.navReserve, href: "#reservation-section" },
              ]}
              baseColor="#3d281a"
              pillColor="#fbf9f6"
              hoveredPillTextColor="#fbf9f6"
              pillTextColor="#3d281a"
              initialLoadAnimation={true}
            />
          </div>

          {/* Language Switcher & Dine-in CTA */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Language Toggle */}
            <button 
              id="language-toggle"
              onClick={() => setLang(lang === 'ms' ? 'en' : 'ms')}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-full border border-brand-coffee/10 text-xs font-mono font-medium text-brand-coffee hover:bg-brand-cream/40 transition-all cursor-pointer"
              title="Tukar Bahasa / Change Language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'ms' ? 'EN' : 'MS'}</span>
            </button>

            {/* Header Reservation Button */}
            <a 
              href="#reservation-section" 
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-coffee hover:bg-brand-gold text-brand-cream text-xs font-medium tracking-wide transition-all duration-300 shadow-sm"
            >
              {currentTranslation.navReserve}
            </a>
          </div>

        </div>
      </header>

      {/* 3. Hero Section */}
      <section id="hero-section" className="relative py-12 md:py-24 bg-gradient-to-b from-brand-beige to-brand-cream/40 overflow-hidden">
        {/* Interactive WebGL Fluid Dynamics Background */}
        <LiquidEther colors={["#c39c6d", "#3d281a", "#f4eee3"]} className="opacity-35" />

        {/* Subtle background graphics */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-80 h-80 bg-brand-coffee/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Rolodex Interactive Inline Text */}
              <div className="text-sm font-mono tracking-wider text-brand-gold font-semibold flex flex-wrap justify-center lg:justify-start items-center gap-x-2">
                <span>{lang === 'ms' ? 'Kami Menyediakan' : 'We Craft'}</span>
                <RolodexText 
                  words={
                    lang === 'ms' 
                      ? ["Sourdough Segar", "Kopi Istimewa", "Pastri Berlapis", "Kebahagiaan Seni"]
                      : ["Artisan Sourdough", "Specialty Coffee", "Laminated Pastries", "Pure Happiness"]
                  }
                  interval={2500}
                  className="text-brand-coffee border-b-2 border-brand-gold pb-0.5"
                />
              </div>

              {/* Badges Stack */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs font-mono">
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  {currentTranslation.badgeFresh}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-coffee/10 border border-brand-coffee/20 text-brand-coffee text-xs font-mono">
                  <Star className="w-3.5 h-3.5 mr-1.5 fill-brand-gold text-brand-gold" />
                  {currentTranslation.badgeRating}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-coffee leading-tight">
                {currentTranslation.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-brand-coffee/75 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-light">
                {currentTranslation.heroSub}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a 
                  href="#gallery-trigger" 
                  className="px-8 py-4 rounded-full bg-brand-coffee hover:bg-brand-gold text-brand-cream text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  {currentTranslation.heroCta1}
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a 
                  href="#reservation-section" 
                  className="px-8 py-4 rounded-full bg-white hover:bg-brand-cream border border-brand-coffee/10 text-brand-coffee text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  {currentTranslation.heroCta2}
                </a>
              </div>

              {/* Little info tags */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-cream max-w-md mx-auto lg:mx-0">
                <div>
                  <span className="block font-serif text-2xl font-bold text-brand-coffee">48h</span>
                  <span className="block text-xs text-brand-coffee/60 font-mono">Slow Fermented</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-brand-coffee">100%</span>
                  <span className="block text-xs text-brand-coffee/60 font-mono">Normandy Butter</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-brand-coffee">80+</span>
                  <span className="block text-xs text-brand-coffee/60 font-mono">Flaky Layers</span>
                </div>
              </div>
            </div>

            {/* Hero Right Media Grid */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Visual Frame */}
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-coffee/10 shadow-2xl relative border-4 border-white">
                  <SafeImage 
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800" 
                    alt="Artisan Sourdough" 
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay shadow gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                  
                  {/* Floating badge inside */}
                  <div className="absolute bottom-6 left-6 right-6 text-brand-cream">
                    <span className="text-xs uppercase font-mono tracking-widest text-brand-gold block mb-1">
                      {lang === 'ms' ? 'TERHANGAT' : 'BESTSELLER'}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold block">
                      {lang === 'ms' ? 'Roti Sourdough Klasik' : 'Rustic Classic Sourdough'}
                    </span>
                  </div>
                </div>

                {/* Second Floating Miniature Frame */}
                <div className="absolute -bottom-8 -left-8 w-44 h-44 hidden md:block rounded-xl overflow-hidden shadow-xl border-4 border-white bg-brand-cream">
                  <SafeImage 
                    src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400" 
                    alt="Latte Art" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Flour Accent Art */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center animate-pulse">
                  <Coffee className="w-8 h-8 text-brand-coffee" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. About & Philosophy Section */}
      <section id="about-section" className="py-20 bg-white border-t border-brand-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
              {currentTranslation.storyTitle}
            </span>
            <AnimatedH3 className="text-3xl sm:text-4xl text-center font-serif font-bold text-brand-coffee">
              {currentTranslation.storySub}
            </AnimatedH3>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 text-brand-coffee/80 leading-relaxed font-sans">
              <p className="text-lg text-brand-coffee font-serif italic">
                "{lang === 'ms' ? 'Kualiti tidak pernah menjadi kebetulan. Ia adalah hasil daripada niat tinggi, usaha ikhlas, dan pelaksanaan pintar.' : 'Quality is never an accident. It is always the result of high intention, sincere effort, and intelligent execution.'}"
              </p>
              <p>{currentTranslation.storyP1}</p>
              <p>{currentTranslation.storyP2}</p>
              
              <div className="flex items-center space-x-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center text-brand-gold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-coffee text-sm">{lang === 'ms' ? 'Ramuan Disahkan Halal' : '100% Halal Certified Ingredients'}</h4>
                  <p className="text-xs text-brand-coffee/60">{lang === 'ms' ? 'Hanya kualiti terbaik untuk komuniti kita' : 'Only the finest quality for our community'}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Feature 1 */}
              <div className="p-6 rounded-xl bg-brand-beige border border-brand-cream/80 space-y-3">
                <div className="w-10 h-10 rounded-full bg-brand-coffee text-brand-cream flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-coffee">{currentTranslation.feature1Title}</h3>
                <p className="text-xs text-brand-coffee/70 leading-relaxed">{currentTranslation.feature1Desc}</p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-xl bg-brand-beige border border-brand-cream/80 space-y-3">
                <div className="w-10 h-10 rounded-full bg-brand-coffee text-brand-cream flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-coffee">{currentTranslation.feature2Title}</h3>
                <p className="text-xs text-brand-coffee/70 leading-relaxed">{currentTranslation.feature2Desc}</p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-xl bg-brand-beige border border-brand-cream/80 space-y-3">
                <div className="w-10 h-10 rounded-full bg-brand-coffee text-brand-cream flex items-center justify-center">
                  <Coffee className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-coffee">{currentTranslation.feature3Title}</h3>
                <p className="text-xs text-brand-coffee/70 leading-relaxed">{currentTranslation.feature3Desc}</p>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-xl bg-brand-beige border border-brand-cream/80 space-y-3">
                <div className="w-10 h-10 rounded-full bg-brand-coffee text-brand-cream flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-coffee">{lang === 'ms' ? 'Penuh Kejujuran' : '100% Baked Clean'}</h3>
                <p className="text-xs text-brand-coffee/70 leading-relaxed">
                  {lang === 'ms' ? 'Tanpa pengawet tambahan atau pelembut roti kimia.' : 'Zero artificial bread improvers, chemicals, or additives.'}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. GSAP Sticky Section - Horizontal Scroll Gallery */}
      <div id="gallery-trigger" ref={horizontalTriggerRef} className="relative bg-brand-espresso text-brand-cream">
        
        {/* Intro/Header inside the sticky sequence (takes full height of first view) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-cream/15 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
                {currentTranslation.galleryTitle}
              </span>
              <AnimatedH3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-brand-cream">
                {lang === 'ms' ? 'Siri Tandatangan Kami' : 'The Signature Collection'}
              </AnimatedH3>
              <p className="text-sm text-brand-cream/70">
                {currentTranslation.gallerySubtitle}
              </p>
            </div>
            
            {/* Scroll Indicator */}
            <div className="flex items-center space-x-3 text-brand-gold font-mono text-xs select-none">
              <span className="animate-pulse">{currentTranslation.galleryHint}</span>
              <div className="w-8 h-px bg-brand-gold" />
            </div>
          </div>
        </div>

        {/* The horizontal scrollable container wrapper */}
        <div className="overflow-hidden pb-20">
          <div 
            ref={horizontalSectionRef} 
            className="flex space-x-8 px-4 sm:px-12 lg:px-24 w-max items-stretch"
          >
            {galleryItems.map((item, idx) => (
              <div 
                key={item.id} 
                className="w-[85vw] sm:w-[500px] bg-brand-coffee/45 border border-brand-cream/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:border-brand-gold/40 flex-shrink-0"
              >
                {/* Media frame */}
                <div className="space-y-6">
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-brand-espresso relative">
                    <SafeImage 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {/* Number stamp */}
                    <div className="absolute top-4 left-4 bg-brand-espresso/80 text-brand-gold font-mono text-xs w-8 h-8 rounded-full flex items-center justify-center border border-brand-gold/30">
                      0{idx + 1}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase font-mono bg-brand-gold/15 text-brand-gold px-2.5 py-0.5 rounded border border-brand-gold/20">
                        {item.category}
                      </span>
                      <span className="font-serif text-xl font-bold text-brand-gold">
                        RM {item.price.toFixed(2)}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-cream leading-tight">
                      {lang === 'ms' ? item.malayName : item.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-brand-cream/70 leading-relaxed h-12 overflow-hidden">
                      {lang === 'ms' ? item.malayDescription : item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-cream/10 mt-6 space-y-4">
                  {/* Taste Notes Badge */}
                  {item.tasteNotes && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tasteNotes.map((note, nIdx) => (
                        <span key={nIdx} className="text-[10px] bg-brand-cream/5 text-brand-cream/80 px-2 py-0.5 rounded-full font-mono">
                          • {note}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 text-[10px] text-brand-cream/60 font-mono">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-brand-gold" />
                      {item.prepTime}
                    </span>
                  </div>

                </div>
              </div>
            ))}

            {/* Final Slide with CTA */}
            <div className="w-[85vw] sm:w-[420px] bg-brand-gold text-brand-espresso rounded-2xl p-8 flex flex-col justify-between flex-shrink-0">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-brand-espresso text-brand-cream rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-3xl font-bold leading-tight pt-4">
                  {lang === 'ms' ? 'Ingin Tempah Meja Makan?' : 'Reserve a Dine-in Table?'}
                </h3>
                <p className="text-sm text-brand-espresso/80 leading-relaxed font-sans">
                  {lang === 'ms' 
                    ? 'Tempah meja anda secara dalam talian hari ini untuk menikmati suasana kopi dan pastri segar yang selesa.' 
                    : 'Secure your cozy spot in advance today to enjoy vintage coffee brews and fresh pastries with your family.'}
                </p>
              </div>

              <a 
                href="#reservation-section" 
                className="w-full py-4 bg-brand-espresso text-brand-cream hover:bg-brand-coffee rounded-xl text-xs font-semibold uppercase tracking-wider text-center transition-all duration-300 block shadow-md"
              >
                {lang === 'ms' ? 'Tempah Meja Sekarang' : 'Book a Table Now'}
              </a>
            </div>

          </div>
        </div>
      </div>



      {/* 7. Full Menu Catalog (Tabbed & Filterable) */}
      <section id="menu-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
              {lang === 'ms' ? 'PILIHAN PENUH KAMI' : 'EXPLORE ALL FLAVORS'}
            </span>
            <AnimatedH3 className="text-3xl sm:text-4xl text-center font-serif font-bold text-brand-coffee">
              {currentTranslation.menuTitle}
            </AnimatedH3>
            <p className="text-sm text-brand-coffee/70">
              {currentTranslation.menuSub}
            </p>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          </div>

          {/* Filter Categories Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
            <button
              onClick={() => setActiveMenuCategory('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-300 ${
                activeMenuCategory === 'all' 
                  ? 'bg-brand-coffee text-brand-cream shadow-sm' 
                  : 'bg-brand-beige text-brand-coffee hover:bg-brand-cream'
              }`}
            >
              {currentTranslation.catAll}
            </button>
            <button
              onClick={() => setActiveMenuCategory('bakery')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-300 ${
                activeMenuCategory === 'bakery' 
                  ? 'bg-brand-coffee text-brand-cream shadow-sm' 
                  : 'bg-brand-beige text-brand-coffee hover:bg-brand-cream'
              }`}
            >
              {currentTranslation.catBakery}
            </button>
            <button
              onClick={() => setActiveMenuCategory('pastry')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-300 ${
                activeMenuCategory === 'pastry' 
                  ? 'bg-brand-coffee text-brand-cream shadow-sm' 
                  : 'bg-brand-beige text-brand-coffee hover:bg-brand-cream'
              }`}
            >
              {currentTranslation.catPastry}
            </button>
            <button
              onClick={() => setActiveMenuCategory('espresso')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-300 ${
                activeMenuCategory === 'espresso' 
                  ? 'bg-brand-coffee text-brand-cream shadow-sm' 
                  : 'bg-brand-beige text-brand-coffee hover:bg-brand-cream'
              }`}
            >
              {currentTranslation.catEspresso}
            </button>
            <button
              onClick={() => setActiveMenuCategory('signature')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-300 ${
                activeMenuCategory === 'signature' 
                  ? 'bg-brand-coffee text-brand-cream shadow-sm' 
                  : 'bg-brand-beige text-brand-coffee hover:bg-brand-cream'
              }`}
            >
              {currentTranslation.catSignature}
            </button>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenuItems.map((item) => (
              <div 
                key={item.id}
                className="bg-brand-beige/35 border border-brand-cream/80 rounded-xl overflow-hidden p-4 flex gap-4 transition-all hover:border-brand-gold/60 hover:shadow-sm"
              >
                {/* Product Small Thumb */}
                <SafeImage 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-24 rounded-lg overflow-hidden bg-brand-cream shrink-0"
                />

                {/* Product info */}
                <div className="flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="font-serif font-bold text-brand-coffee text-base sm:text-lg leading-tight">
                        {lang === 'ms' ? item.malayName : item.name}
                      </h3>
                      <span className="font-mono text-brand-gold font-bold text-sm shrink-0 pl-2">
                        RM {item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-brand-coffee/65 mt-1 leading-relaxed line-clamp-2">
                      {lang === 'ms' ? item.malayDescription : item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-brand-cream/60 mt-2">
                    <span className="text-[9px] uppercase font-mono tracking-wider text-brand-coffee/50">
                      {item.category}
                    </span>
                    
                    <button 
                      onClick={() => setSelectedMenuItem(item)}
                      className="text-[10px] font-mono font-medium text-brand-gold hover:text-brand-coffee flex items-center gap-1"
                    >
                      <Info className="w-3 h-3" />
                      {currentTranslation.viewIngredients}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. Interactive Detail Modal (For Menu Item Dialogs) */}
      {selectedMenuItem && (
        <div className="fixed inset-0 bg-brand-espresso/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-brand-beige w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-brand-cream/30 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header/Image */}
            <div className="relative aspect-[16/9] bg-brand-espresso">
              <SafeImage 
                src={selectedMenuItem.image} 
                alt={selectedMenuItem.name} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedMenuItem(null)}
                className="absolute top-4 right-4 bg-brand-espresso/80 text-brand-cream hover:bg-brand-gold hover:text-brand-espresso w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-mono bg-brand-gold/15 text-brand-gold px-2.5 py-0.5 rounded border border-brand-gold/20">
                    {selectedMenuItem.category}
                  </span>
                  <span className="font-serif text-2xl font-bold text-brand-coffee">
                    RM {selectedMenuItem.price.toFixed(2)}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-brand-coffee">
                  {lang === 'ms' ? selectedMenuItem.malayName : selectedMenuItem.name}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-brand-coffee/85 leading-relaxed bg-white p-4 rounded-xl border border-brand-cream">
                  <p className="font-serif italic font-medium text-xs text-brand-gold uppercase tracking-wider mb-1">
                    {lang === 'ms' ? 'Penerangan Hidangan' : 'Culinary Description'}
                  </p>
                  <p>{lang === 'ms' ? selectedMenuItem.malayDescription : selectedMenuItem.description}</p>
                </div>

                {/* Additional Spec notes */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3 bg-brand-cream/35 rounded-lg">
                    <span className="block text-brand-coffee/50 text-[10px] uppercase">{currentTranslation.allergens}</span>
                    <span className="block font-semibold text-brand-coffee mt-1">
                      {selectedMenuItem.category === 'bakery' || selectedMenuItem.category === 'pastry' 
                        ? (lang === 'ms' ? 'Gluten, Gluten Gandum, Mentega Tenusu' : 'Gluten, Wheat, Dairy Butter')
                        : (lang === 'ms' ? 'Kandungan Kafein Tinggi' : 'High Caffeine Content')}
                    </span>
                  </div>
                  <div className="p-3 bg-brand-cream/35 rounded-lg">
                    <span className="block text-brand-coffee/50 text-[10px] uppercase">{lang === 'ms' ? 'Status Bahan' : 'Halal Status'}</span>
                    <span className="block font-semibold text-green-700 flex items-center gap-1 mt-1">
                      <Check className="w-3.5 h-3.5" />
                      Halal Certified
                    </span>
                  </div>
                </div>
              </div>



              {/* Close Button */}
              <button 
                onClick={() => setSelectedMenuItem(null)}
                className="w-full py-3 bg-brand-beige hover:bg-brand-cream border border-brand-cream text-brand-coffee text-xs font-mono uppercase tracking-wider rounded-xl font-bold transition-colors"
              >
                {currentTranslation.close}
              </button>

            </div>

          </div>
        </div>
      )}

      {/* 9. Chef's Philosophy Quote Section */}
      <section className="py-20 bg-brand-coffee text-brand-cream relative overflow-hidden">
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative">
          <BookOpen className="w-10 h-10 text-brand-gold mx-auto" />
          
          <blockquote className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-brand-cream/90 font-light">
            {lang === 'ms'
              ? '"Roti dan kopi adalah dua elemen yang paling jujur dalam dunia kulinari. Mereka tidak boleh dipalsukan. Jika anda menggunakan mentega murah, atau tergesa-gesa dengan masa penapaian, atau memanggang biji kopi dengan buruk—semuanya akan dikesan pada gigitan dan hirupan pertama. Kejujuran adalah resipi mutlak kami."'
              : '"Bread and coffee are two of the most honest substances in the culinary world. They cannot be faked. If you use cheap butter, rush the fermentation, or roast the beans poorly—everything is revealed in the first bite and first sip. Honesty is our ultimate recipe."'}
          </blockquote>

          <div className="space-y-1">
            <span className="block font-serif text-lg font-bold text-brand-gold">Chef Khairul Anwar</span>
            <span className="block text-xs font-mono uppercase text-brand-cream/60">
              {lang === 'ms' ? 'Master Baker & Pengasas Kopi & Roti' : 'Master Baker & Founder, Kopi & Roti'}
            </span>
          </div>
        </div>
      </section>

      {/* 10. Customer Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
              {lang === 'ms' ? 'MAKLUM BALAS TETAMU' : 'TESTIMONIALS'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-coffee">
              {lang === 'ms' ? 'Apa Kata Pencinta Kopi & Roti' : 'What Our Guests Say'}
            </h2>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="bg-brand-beige/35 border border-brand-cream p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex space-x-1 text-brand-gold">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>

                  <p className="text-sm text-brand-coffee/85 italic leading-relaxed font-sans">
                    "{test.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-brand-cream/60">
                  <div className="w-10 h-10 rounded-full bg-brand-coffee text-brand-cream font-serif font-bold text-sm flex items-center justify-center">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-coffee text-sm">{test.name}</h4>
                    <p className="text-[10px] uppercase font-mono text-brand-gold">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <FAQSection lang={lang} />

      {/* 11. Interactive Table Reservation & Box Order Form */}
      <section id="reservation-section" className="py-20 bg-brand-cream/35 border-t border-brand-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          <div className="text-center space-y-4 mb-12">
            <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
              {currentTranslation.navReserve}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-coffee">
              {currentTranslation.formTitle}
            </h2>
            <p className="text-sm text-brand-coffee/70">
              {currentTranslation.formSub}
            </p>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          </div>

          <div className="bg-white rounded-2xl border border-brand-cream shadow-sm p-6 sm:p-10 space-y-8">
            
            {!submittedBooking ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                


                {/* 2. Customer Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                      {currentTranslation.labelName} *
                    </label>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aizat Rahman"
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold ${
                        formErrors.name ? 'border-red-500' : 'border-brand-cream'
                      }`}
                    />
                    {formErrors.name && (
                      <span className="text-[11px] text-red-600 font-mono mt-1 block">{formErrors.name}</span>
                    )}
                  </div>

                  {/* 3. Phone Number */}
                  <div>
                    <label htmlFor="phone-input" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                      {currentTranslation.labelPhone} *
                    </label>
                    <input
                      type="tel"
                      id="phone-input"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +60123456789"
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold ${
                        formErrors.phone ? 'border-red-500' : 'border-brand-cream'
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="text-[11px] text-red-600 font-mono mt-1 block">{formErrors.phone}</span>
                    )}
                  </div>
                </div>

                {/* 4. Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date-input" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                      {currentTranslation.labelDate} *
                    </label>
                    <input
                      type="date"
                      id="date-input"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold ${
                        formErrors.date ? 'border-red-500' : 'border-brand-cream'
                      }`}
                    />
                    {formErrors.date && (
                      <span className="text-[11px] text-red-600 font-mono mt-1 block">{formErrors.date}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="time-select" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                      {currentTranslation.labelTime}
                    </label>
                    <select
                      id="time-select"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    >
                      <option value="08:00">08:00 AM</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="19:00">07:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* 5. Guests (Only relevant for Dine in) */}
                {bookingType === 'table' && (
                  <div>
                    <label htmlFor="guests-select" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                      {currentTranslation.labelGuests}
                    </label>
                    <select
                      id="guests-select"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    >
                      <option value="1">1 Pax</option>
                      <option value="2">2 Pax</option>
                      <option value="3">3 Pax</option>
                      <option value="4">4 Pax</option>
                      <option value="5">5 Pax</option>
                      <option value="6">6 Pax</option>
                      <option value="7">7 Pax</option>
                      <option value="8+">8+ Pax (Large Table)</option>
                    </select>
                  </div>
                )}

                {/* 6. Special Notes / Custom Box specifications */}
                <div>
                  <label htmlFor="notes-area" className="block text-xs font-mono font-bold uppercase text-brand-coffee/60 mb-2">
                    {currentTranslation.labelNotes}
                  </label>
                  <textarea
                    id="notes-area"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder={lang === 'ms' ? "cth. Meminta meja dekat tingkap jika ada." : "e.g. Requesting window table if possible."}
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige/25 text-sm font-sans text-brand-coffee focus:outline-none focus:ring-1 focus:ring-brand-gold"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-brand-coffee hover:bg-brand-gold text-brand-cream text-sm font-serif tracking-wider font-bold uppercase transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {currentTranslation.submitting}
                    </span>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-brand-gold" />
                      {currentTranslation.btnSubmit}
                    </>
                  )}
                </button>

              </form>
            ) : (
              // Booking success Ticket Layout (Bilingual)
              <div id="success-ticket-anchor" className="space-y-6">
                
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-brand-coffee">
                    {currentTranslation.successTitle}
                  </h3>
                  <p className="text-sm text-brand-coffee/70 max-w-md mx-auto">
                    {currentTranslation.successSub}
                  </p>
                </div>

                {/* Digital Ticket Frame */}
                <div className="border border-brand-cream rounded-2xl overflow-hidden shadow-md bg-brand-beige">
                  
                  {/* Ticket Header */}
                  <div className="bg-brand-espresso p-4 flex justify-between items-center text-brand-cream font-mono text-xs border-b border-brand-cream/15">
                    <div className="flex items-center space-x-2">
                      <Coffee className="w-4 h-4 text-brand-gold" />
                      <span className="font-serif text-brand-gold font-bold">{currentTranslation.brandName}</span>
                    </div>
                    <span className="bg-green-700/80 text-[10px] text-brand-cream px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                      {currentTranslation.ticketConfirmed}
                    </span>
                  </div>

                  {/* Ticket Body */}
                  <div className="p-6 space-y-6">
                    
                    {/* Reference and Type Block */}
                    <div className="grid grid-cols-2 gap-4 border-b border-brand-cream/60 pb-4">
                      <div>
                        <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">
                          {currentTranslation.ticketCode}
                        </span>
                        <span className="block text-sm font-mono font-bold text-brand-coffee mt-0.5">
                          {submittedBooking.id}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">
                          {currentTranslation.labelType}
                        </span>
                        <span className="block text-xs font-bold text-brand-coffee mt-0.5 uppercase">
                          {submittedBooking.bookingType === 'table' ? currentTranslation.typeTable : currentTranslation.typeBox}
                        </span>
                      </div>
                    </div>

                    {/* Details Column Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-brand-cream/60 pb-4">
                      <div className="space-y-3">
                        <div>
                          <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">{currentTranslation.labelName}</span>
                          <span className="block text-sm font-medium text-brand-coffee mt-0.5">{submittedBooking.name}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">{currentTranslation.labelPhone}</span>
                          <span className="block text-sm font-mono text-brand-coffee mt-0.5">{submittedBooking.phone}</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">{lang === 'ms' ? 'Tarikh & Waktu' : 'Date & Time'}</span>
                          <span className="block text-sm font-medium text-brand-coffee mt-0.5">
                            {submittedBooking.date} @ {submittedBooking.time}
                          </span>
                        </div>
                        {submittedBooking.bookingType === 'table' && (
                          <div>
                            <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">{currentTranslation.labelGuests}</span>
                            <span className="block text-sm font-medium text-brand-coffee mt-0.5">{submittedBooking.guests} Pax</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* QR Code and Instructions Block */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
                      <div className="space-y-2 text-center sm:text-left max-w-xs">
                        <span className="block text-[10px] uppercase font-mono text-brand-coffee/50">
                          {lang === 'ms' ? 'Arahan Kemasukan' : 'Check-In Guidelines'}
                        </span>
                        <p className="text-xs text-brand-coffee/80 leading-relaxed">
                          {lang === 'ms'
                            ? "Sila hadir tepat pada masa tempahan. Tempahan akan dipegang selama maksima 15 minit sebelum dilepaskan."
                            : "Kindly arrive within 15 minutes of your slot. Present this ticket code at the counter upon arrival."}
                        </p>
                      </div>

                      {/* Mock QR code vector SVG */}
                      <div className="w-24 h-24 bg-white border-2 border-brand-coffee p-1 rounded-lg shrink-0 flex items-center justify-center relative shadow-sm">
                        <svg viewBox="0 0 100 100" className="w-full h-full text-brand-espresso" fill="currentColor">
                          {/* Anchor squares */}
                          <rect x="5" y="5" width="25" height="25" />
                          <rect x="10" y="10" width="15" height="15" fill="white" />
                          <rect x="13" y="13" width="9" height="9" />

                          <rect x="70" y="5" width="25" height="25" />
                          <rect x="75" y="10" width="15" height="15" fill="white" />
                          <rect x="78" y="13" width="9" height="9" />

                          <rect x="5" y="70" width="25" height="25" />
                          <rect x="10" y="75" width="15" height="15" fill="white" />
                          <rect x="13" y="78" width="9" height="9" />

                          {/* Random QR noise blocks */}
                          <rect x="35" y="10" width="10" height="5" />
                          <rect x="50" y="5" width="15" height="10" />
                          <rect x="40" y="20" width="5" height="15" />
                          <rect x="55" y="25" width="10" height="5" />
                          
                          <rect x="35" y="45" width="15" height="15" />
                          <rect x="55" y="40" width="15" height="15" />
                          <rect x="75" y="45" width="10" height="15" />

                          <rect x="10" y="35" width="20" height="5" />
                          <rect x="5" y="45" width="10" height="15" />

                          <rect x="35" y="75" width="15" height="10" />
                          <rect x="55" y="70" width="5" height="25" />
                          <rect x="70" y="80" width="20" height="5" />
                          <rect x="80" y="70" width="10" height="15" />
                        </svg>
                        <div className="absolute inset-0 bg-transparent" title="Mock Reservation QR Code" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={handleResetBooking}
                  className="w-full py-3 rounded-xl border border-brand-coffee text-brand-coffee hover:bg-brand-cream/40 text-xs font-mono uppercase tracking-wider font-bold transition-all"
                >
                  {currentTranslation.ticketReset}
                </button>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* 12. Map, Address, FAQs & Hours */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Address & Hours */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest font-mono text-brand-gold font-bold block">
                  {lang === 'ms' ? 'KUNJUNGI KAMI' : 'VISIT US'}
                </span>
                <h2 className="font-serif text-3xl font-bold text-brand-coffee">
                  {lang === 'ms' ? 'ILRKSY Cafe Pusat' : 'ILRKSY Cafe Headquarters'}
                </h2>
              </div>

              {/* Hours Grid */}
              <div className="bg-brand-beige p-6 sm:p-8 rounded-2xl border border-brand-cream space-y-4">
                <h3 className="font-serif font-bold text-brand-coffee text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-gold" />
                  {currentTranslation.hoursTitle}
                </h3>
                <div className="space-y-2 text-sm font-mono">
                  <div className="flex justify-between py-1.5 border-b border-brand-cream/60">
                    <span className="text-brand-coffee/70">{currentTranslation.hoursWeekdays}</span>
                    <span className="font-bold text-brand-coffee">07:30 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-brand-coffee/70">{currentTranslation.hoursWeekends}</span>
                    <span className="font-bold text-brand-coffee">08:00 AM - 09:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Contact and address Cards */}
              <div className="space-y-4 text-sm font-sans text-brand-coffee">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-base mb-1">{currentTranslation.addressTitle}</strong>
                    <span className="text-brand-coffee/85">
                      No. 42G, Jalan Telawi 5, Bangsar Baru, 59100 Kuala Lumpur, Malaysia
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-base mb-1">Hubungi Talian Utama</strong>
                    <span className="text-brand-coffee/85 font-mono">+60 3-2284 9812</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Aesthetic Real Google Map Embed */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-brand-cream border border-brand-cream shadow-sm">
              <iframe
                title="ILRKSY Cafe Google Map"
                src="https://maps.google.com/maps?q=No.%2042G,%20Jalan%20Telawi%205,%20Bangsar%20Baru,%2059100%20Kuala%20Lumpur,%20Malaysia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="absolute inset-0 w-full h-full border-0 brightness-95 filter"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              {/* Floating Address Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-brand-espresso/90 text-brand-cream p-4 rounded-xl border border-brand-cream/10 flex items-center justify-between gap-4 z-10">
                <div className="text-xs">
                  <span className="font-serif font-bold text-brand-gold text-sm block mb-1">📍 Bangsar, KL</span>
                  <span className="text-brand-cream/70 font-light block leading-relaxed">
                    Opposite Bangsar Village II, easy parking lot access.
                  </span>
                </div>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-brand-gold hover:bg-brand-cream text-brand-espresso font-mono font-bold text-[10px] uppercase rounded-lg tracking-wider transition-colors shrink-0"
                >
                  {lang === 'ms' ? 'Peta' : 'Map'}
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-brand-espresso text-brand-cream py-16 border-t border-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding Column */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-coffee flex items-center justify-center text-brand-cream border border-brand-gold/30">
                  <Coffee className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <span className="font-serif text-xl font-bold tracking-tight text-brand-gold block leading-none">
                    {currentTranslation.brandName}
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-brand-cream/50 block mt-1">
                    {currentTranslation.tagline}
                  </span>
                </div>
              </div>
              <p className="text-xs text-brand-cream/65 leading-relaxed max-w-sm">
                {currentTranslation.footerDesc}
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4 text-xs font-mono">
              <h4 className="font-serif font-bold text-brand-gold text-sm uppercase tracking-wider">
                {lang === 'ms' ? 'Navigasi Pantas' : 'Quick Navigation'}
              </h4>
              <ul className="space-y-2 text-brand-cream/75">
                <li><a href="#hero-section" className="hover:text-brand-gold transition-colors">{lang === 'ms' ? 'Atas Halaman' : 'Top of Page'}</a></li>
                <li><a href="#about-section" className="hover:text-brand-gold transition-colors">{currentTranslation.navAbout}</a></li>
                <li><a href="#gallery-trigger" className="hover:text-brand-gold transition-colors">{currentTranslation.navGallery}</a></li>
                <li><a href="#box-section" className="hover:text-brand-gold transition-colors">{currentTranslation.navBox}</a></li>
                <li><a href="#menu-section" className="hover:text-brand-gold transition-colors">{currentTranslation.navMenu}</a></li>
              </ul>
            </div>

            {/* Contact details */}
            <div className="space-y-4 text-xs font-mono">
              <h4 className="font-serif font-bold text-brand-gold text-sm uppercase tracking-wider">
                {lang === 'ms' ? 'Media Sosial' : 'Social Channels'}
              </h4>
              <ul className="space-y-2 text-brand-cream/75">
                <li><a href="https://instagram.com" className="hover:text-brand-gold transition-colors">@kopi_dan_roti</a></li>
                <li><a href="https://facebook.com" className="hover:text-brand-gold transition-colors">facebook.com/kopidanroti</a></li>
                <li><a href="https://twitter.com" className="hover:text-brand-gold transition-colors">twitter.com/kopidanroti</a></li>
                <li className="text-brand-cream/45 pt-2">© 2026 Kopi & Roti.</li>
                <li className="text-brand-cream/45 text-[10px]">All Rights Reserved. Halal Toyyiban.</li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright and disclaimer */}
          <div className="pt-8 border-t border-brand-cream/10 text-center text-[11px] text-brand-cream/45 font-mono flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>
              {lang === 'ms' ? 'Dibuat dengan kejujuran di Bangsar, KL.' : 'Handcrafted with pride in Bangsar, KL.'}
            </span>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-gold transition-colors">{lang === 'ms' ? 'Dasar Privasi' : 'Privacy Policy'}</a>
              <a href="#" className="hover:text-brand-gold transition-colors">{lang === 'ms' ? 'Terma Syarat' : 'Terms of Service'}</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Circular Scroll to Top Button */}
      <button
        ref={scrollTopRef}
        id="scroll-to-top"
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 z-[999] w-12 h-12 rounded-full bg-brand-espresso text-brand-gold hover:bg-brand-coffee hover:text-brand-cream border border-brand-gold/30 shadow-lg flex items-center justify-center transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-gold"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300 ease-out" />
      </button>

    </div>
  );
}
