const FALLBACK_MENU = {
  categories: [
    { id: 'v60', ar: 'قهوة V60', en: 'V60 Coffee' },
    { id: 'hot-coffee', ar: 'القهوة الساخنة', en: 'Hot Coffee' },
    { id: 'jabana', ar: 'الجبنة السودانية', en: 'Sudanese Jabana' },
    { id: 'tea', ar: 'الشاي والأعشاب', en: 'Tea & Herbs' },
    { id: 'warm', ar: 'مشروبات دافئة', en: 'Warm Drinks' },
    { id: 'cold', ar: 'المشروبات الباردة', en: 'Cold Drinks' },
    { id: 'frappuccino', ar: 'فرابتشينو', en: 'Frappuccino' },
    { id: 'juices', ar: 'العصائر', en: 'Fresh Juices' },
    { id: 'mojito', ar: 'الموهيتو', en: 'Mojito' }
  ],
  items: [
    { id: 'v60-hot', category: 'v60', ar: 'ساخن', en: 'Hot V60', price: 14, kcal: 5, descAr: 'قهوة مقطرة يدوياً بقوام خفيف ونكهة صافية.', descEn: 'Hand-poured drip with a light body and clean flavor.' },
    { id: 'v60-iced', category: 'v60', ar: 'بارد', en: 'Iced V60', price: 14, kcal: 5, descAr: 'قهوة مقطرة على الثلج تبرز النكهات الفاكهية والمنعشة.', descEn: 'Flash-chilled pour-over coffee highlighting bright, refreshing notes.' },

    { id: 'espresso', category: 'hot-coffee', ar: 'إسبريسو', en: 'Espresso', price: 8, kcal: 5, descAr: 'جرعة إسبريسو مركزة بكريما ذهبية غنية.', descEn: 'Rich, concentrated espresso shot topped with golden crema.' },
    { id: 'americano', category: 'hot-coffee', ar: 'أمريكانو', en: 'Americano', price: 8, kcal: 5, descAr: 'إسبريسو ممزوج بالماء الساخن لمذاق سلس ومتوازن.', descEn: 'Smooth espresso diluted with hot water for a clean finish.' },
    { id: 'cappuccino', category: 'hot-coffee', ar: 'كابتشينو', en: 'Cappuccino', price: 12, kcal: 95, descAr: 'إسبريسو مع حليب مبخر ورغوة كثيفة ومخملية.', descEn: 'Classic espresso with steamed milk and thick velvety microfoam.' },
    { id: 'cortado', category: 'hot-coffee', ar: 'كورتادو', en: 'Cortado', price: 11, kcal: 65, descAr: 'توازن مثالي بين الإسبريسو وكمية متساوية من الحليب الدافئ.', descEn: 'Equal parts rich espresso and silky warm milk.' },
    { id: 'latte', category: 'hot-coffee', ar: 'لاتيه', en: 'Latte', price: 13, kcal: 180, descAr: 'إسبريسو ناعم مع حليب مبخر وطبقة رغوة خفيفة.', descEn: 'Creamy steamed milk poured over smooth specialty espresso.' },
    { id: 'flat-white', category: 'hot-coffee', ar: 'فلات وايت', en: 'Flat White', price: 12, kcal: 130, descAr: 'إسبريسو مزدوج مع حليب مخملي بقوام غني.', descEn: 'Double ristretto-style espresso with silky microfoam.' },
    { id: 'mocha', category: 'hot-coffee', ar: 'موكا', en: 'Mocha', price: 13, kcal: 260, descAr: 'مزيج فاخر من الإسبريسو والشوكولاتة الداكنة والحليب.', descEn: 'Espresso blended with rich dark chocolate and steamed milk.' },
    { id: 'spanish-latte', category: 'hot-coffee', ar: 'سبانيش لاتيه', en: 'Spanish Latte', price: 13, kcal: 220, featured: true, descAr: 'الأكثر طلباً؛ إسبريسو مع حليب مبخر ولمسة حليب مكثف محلى.', descEn: 'House favorite; espresso with steamed milk and sweet condensed milk.' },
    { id: 'coffee-of-the-day', category: 'hot-coffee', ar: 'قهوة اليوم', en: 'Coffee of the Day', price: 10, kcal: 5, descAr: 'محصول يومي مختار بعناية ومحضر طازجاً.', descEn: 'Freshly brewed daily selection of specialty filter coffee.' },
    { id: 'turkish-coffee', category: 'hot-coffee', ar: 'قهوة تركية', en: 'Turkish Coffee', price: 7, kcal: 5, descAr: 'قهوة تركية أصيلة مطحونة ناعماً برغوة تقليدية.', descEn: 'Traditional finely ground Turkish coffee brewed to perfection.' },

    { id: 'sudanese-jabana', category: 'jabana', ar: 'جبنة سودانية', en: 'Sudanese Jabana', price: 7, kcal: 5, descAr: 'فنجان قهوة سودانية أصيلة محمصة بتوابل عطرية دافئة.', descEn: 'Authentic Sudanese spiced coffee served in a traditional cup.' },
    { id: 'sudanese-jabana-pot', category: 'jabana', ar: 'جبنة سودانية في جبنة', en: 'Sudanese Jabana (Full Pot)', price: 20, kcal: 5, featured: true, descAr: 'تقديم متكامل في إناء الجبنة الفخاري التقليدي للمشاركة والأجواء الدافئة.', descEn: 'Signature full clay Jabana pot brewed with aromatic spices for sharing.' },

    { id: 'red-tea', category: 'tea', ar: 'شاي أحمر', en: 'Red Tea', price: 5, kcal: 2, descAr: 'شاي أحمر فاخر مخدر على الأصول.', descEn: 'Classic full-bodied black tea steeped to perfection.' },
    { id: 'green-tea', category: 'tea', ar: 'شاي أخضر', en: 'Green Tea', price: 5, kcal: 2, descAr: 'شاي أخضر نقي وخفيف بطعم منعش.', descEn: 'Light and refreshing pure green tea leaves.' },
    { id: 'green-tea-mint', category: 'tea', ar: 'شاي أخضر بالنعناع', en: 'Green Tea with Mint', price: 5, kcal: 2, descAr: 'شاي أخضر ممزوج بأوراق النعناع الطازج.', descEn: 'Soothing green tea infused with fresh mint leaves.' },
    { id: 'fresh-mint', category: 'tea', ar: 'نعناع', en: 'Fresh Mint', price: 4, kcal: 2, descAr: 'منقوع أوراق النعناع الطازج المهدئ.', descEn: 'Fragrant infusion of freshly picked mint leaves.' },
    { id: 'hot-karkadeh', category: 'tea', ar: 'كركدي', en: 'Hot Karkadeh', price: 5, kcal: 5, descAr: 'مشروب الكركديه الدافئ بنكهة طبيعية منعشة.', descEn: 'Warm ruby-red hibiscus infusion with tangy floral notes.' },
    { id: 'ginger-lemon', category: 'tea', ar: 'زنجبيل بالليمون', en: 'Ginger Lemon', price: 6, kcal: 10, descAr: 'زنجبيل طازج دافئ مع عصرة ليمون منعشة.', descEn: 'Warm fresh ginger brewed with zesty lemon.' },
    { id: 'ginger-orange', category: 'tea', ar: 'زنجبيل بالبرتقال', en: 'Ginger Orange', price: 7, kcal: 25, descAr: 'مزيج دافئ من الزنجبيل الطازج والبرتقال الطبيعي.', descEn: 'Aromatic fresh ginger paired with sweet citrus orange.' },
    { id: 'milk-tea', category: 'tea', ar: 'شاي حليب', en: 'Milk Tea', price: 6, kcal: 110, descAr: 'شاي أحمر غني ممزوج بالحليب الدافئ.', descEn: 'Smooth, comforting black tea blended with warm milk.' },
    { id: 'spiced-milk-tea', category: 'tea', ar: 'شاي حليب مقنن', en: 'Spiced Milk Tea', price: 6, kcal: 110, descAr: 'شاي حليب على الطريقة الخاصة ببهارات عطرية متوازنة.', descEn: 'Traditional spiced milk tea with warm aromatic cardamom notes.' },
    { id: 'red-tea-pot', category: 'tea', ar: 'براد شاي أحمر', en: 'Red Tea Pot', price: 15, kcal: 5, descAr: 'إبريق شاي أحمر مثالي للجلسات والمشاركة.', descEn: 'Generous pot of freshly brewed red tea for sharing.' },
    { id: 'milk-tea-pot', category: 'tea', ar: 'براد شاي حليب', en: 'Milk Tea Pot', price: 20, kcal: 300, descAr: 'إبريق شاي حليب ساخن وكريمي للجلسات.', descEn: 'Full pot of rich, creamy hot milk tea for the table.' },

    { id: 'hot-chocolate', category: 'warm', ar: 'هوت تشوكليت', en: 'Hot Chocolate', price: 12, kcal: 230, descAr: 'شوكولاتة ساخنة غنية وكريمية لمزاج دافئ.', descEn: 'Velvety, indulgent hot chocolate crafted for cozy moments.' },
    { id: 'sahlab', category: 'warm', ar: 'سحلب', en: 'Sahlab', price: 12, kcal: 280, descAr: 'سحلب تقليدي دافئ بقوام كريمي ورشة قرفة.', descEn: 'Creamy traditional winter sahlab dusted with warm cinnamon.' },
    { id: 'hot-cider', category: 'warm', ar: 'هوت سيدر', en: 'Hot Cider', price: 7, kcal: 95, descAr: 'عصير تفاح دافئ متبل بالقرفة والقرنفل.', descEn: 'Warm spiced apple cider with comforting cinnamon notes.' },

    { id: 'mazaj-fal-iced-tea', category: 'cold', ar: 'آيس تي مزاج فال', en: 'Mazaj Fal Iced Tea', price: 8, kcal: 10, featured: true, descAr: 'خلطة مزاج فال الخاصة للشاي المثلج المنعش.', descEn: 'Our signature house-crafted chilled iced tea blend.' },
    { id: 'peach-iced-tea', category: 'cold', ar: 'آيس تي خوخ', en: 'Peach Iced Tea', price: 8, kcal: 15, descAr: 'شاي مثلج بنكهة الخوخ الناضج والمنعش.', descEn: 'Chilled tea infused with sweet, juicy peach flavor.' },
    { id: 'orange-iced-tea', category: 'cold', ar: 'آيس تي برتقال', en: 'Orange Iced Tea', price: 9, kcal: 20, descAr: 'شاي مثلج بلمسة حمضية منعشة من البرتقال.', descEn: 'Crisp iced tea balanced with bright citrus orange.' },
    { id: 'lemon-iced-tea', category: 'cold', ar: 'آيس تي ليمون', en: 'Lemon Iced Tea', price: 7, kcal: 10, descAr: 'شاي مثلج كلاسيكي مع الليمون المنعش.', descEn: 'Classic chilled iced tea with a refreshing lemon twist.' },
    { id: 'iced-americano', category: 'cold', ar: 'آيس أمريكانو', en: 'Iced Americano', price: 8, kcal: 5, descAr: 'إسبريسو بارد مع الماء والثلج لنكهة نقية.', descEn: 'Crisp espresso poured over cold water and crystal ice.' },
    { id: 'iced-latte', category: 'cold', ar: 'آيس لاتيه', en: 'Iced Latte', price: 13, kcal: 180, descAr: 'إسبريسو ممزوج بالحليب البارد والثلج.', descEn: 'Chilled espresso layered with cold milk over ice.' },
    { id: 'iced-spanish', category: 'cold', ar: 'آيس سبانيش', en: 'Iced Spanish Latte', price: 14, kcal: 220, descAr: 'إسبريسو مثلج مع الحليب البارد والحليب المكثف المحلى.', descEn: 'Iced espresso swirled with cold milk and sweet condensed milk.' },
    { id: 'iced-mocha', category: 'cold', ar: 'آيس موكا', en: 'Iced Mocha', price: 15, kcal: 260, descAr: 'قهوة مثلجة غنية بالشوكولاتة والحليب البارد.', descEn: 'Chilled espresso blended with rich chocolate and milk over ice.' },
    { id: 'iced-matcha', category: 'cold', ar: 'آيس ماتشا', en: 'Iced Matcha', price: 15, kcal: 190, descAr: 'ماتشا يابانية فاخرة مخفوقة مع الحليب البارد والثلج.', descEn: 'Ceremonial-grade matcha whisked with cold milk over ice.' },
    { id: 'freddo', category: 'cold', ar: 'الفريدو', en: 'Freddo', price: 8, kcal: 220, descAr: 'قهوة باردة مخفوقة بقوام رغوي منعش.', descEn: 'Chilled whipped coffee with a smooth, frothy texture.' },
    { id: 'soft-drinks', category: 'cold', ar: 'مشروبات غازية', en: 'Soft Drinks', price: 3, kcal: 140, descAr: 'تشكيلة مشروبات غازية باردة.', descEn: 'Assorted ice-cold carbonated soft drinks.' },
    { id: 'mineral-water', category: 'cold', ar: 'مياه معدنية', en: 'Mineral Water', price: 1, kcal: 0, descAr: 'مياه شرب معدنية نقية ومبردة.', descEn: 'Pure, chilled bottled mineral water.' },
    { id: 'diet-soft-drink', category: 'cold', ar: 'دايت', en: 'Diet Soft Drink', price: 3, kcal: 0, descAr: 'مشروب غازي دايت خالٍ من السعرات الحرارية.', descEn: 'Zero-calorie chilled diet soft drink.' },

    { id: 'chocolate-frappuccino', category: 'frappuccino', ar: 'شوكلاته', en: 'Chocolate Frappuccino', price: 13, kcal: 300, descAr: 'مشروب مثلج كريمي مخفوق بنكهة الشوكولاتة الغنية.', descEn: 'Ice-blended creamy chocolate frappuccino.' },
    { id: 'vanilla-frappuccino', category: 'frappuccino', ar: 'فانيليا', en: 'Vanilla Frappuccino', price: 13, kcal: 240, descAr: 'مشروب مثلج ناعم بنكهة الفانيليا الطبيعية.', descEn: 'Smooth ice-blended vanilla bean frappuccino.' },
    { id: 'oreo-frappuccino', category: 'frappuccino', ar: 'أوريو', en: 'Oreo Frappuccino', price: 13, kcal: 350, descAr: 'مزيج مثلج وكريمي مع قطع بسكويت الأوريو المقرمش.', descEn: 'Creamy ice-blended treat loaded with crushed Oreo cookies.' },

    { id: 'fresh-orange', category: 'juices', ar: 'برتقال', en: 'Fresh Orange', price: 12, kcal: 150, descAr: 'عصير برتقال طبيعي طازج 100%.', descEn: '100% freshly squeezed natural orange juice.' },
    { id: 'fresh-mango', category: 'juices', ar: 'مانجو', en: 'Fresh Mango', price: 12, kcal: 180, descAr: 'عصير مانجو طبيعي كثيف ومنعش.', descEn: 'Rich, velvety fresh mango juice.' },
    { id: 'fresh-strawberry', category: 'juices', ar: 'فراولة', en: 'Fresh Strawberry', price: 12, kcal: 90, descAr: 'عصير فراولة طازج بنكهة طبيعية حلوة.', descEn: 'Vibrant and refreshing freshly blended strawberry juice.' },
    { id: 'lemon-mint', category: 'juices', ar: 'ليمون بالنعناع', en: 'Lemon Mint', price: 9, kcal: 50, descAr: 'ليمون طازج مخفوق مع أوراق النعناع والثلج.', descEn: 'Zesty fresh lemon blended with cool mint leaves.' },
    { id: 'tabaldi', category: 'juices', ar: 'تبلدي', en: 'Tabaldi (Baobab)', price: 9, kcal: 100, descAr: 'عصير التبلدي السوداني الطبيعي المنعش.', descEn: 'Traditional refreshing Sudanese baobab fruit drink.' },
    { id: 'aradeib', category: 'juices', ar: 'عرديب', en: 'Aradeib (Tamarind)', price: 9, kcal: 100, descAr: 'عصير العرديب (التمر هندي) الطبيعي البارد.', descEn: 'Chilled natural tamarind drink with a sweet-tangy balance.' },
    { id: 'cold-karkadeh', category: 'juices', ar: 'كركدي', en: 'Cold Karkadeh', price: 9, kcal: 100, descAr: 'عصير كركديه بارد ومنعش بطعم متوازن.', descEn: 'Chilled ruby hibiscus drink served over ice.' },

    { id: 'mazaj-fal-mojito', category: 'mojito', ar: 'موهيتو مزاج فال', en: 'Mazaj Fal Mojito', price: 11, kcal: 180, featured: true, descAr: 'موهيتو مزاج فال المميز بنكهة فوارة منعشة.', descEn: 'Our signature sparkling Mazaj Fal house mojito.' },
    { id: 'blue-mojito', category: 'mojito', ar: 'موهيتو بلو', en: 'Blue Mojito', price: 11, kcal: 160, descAr: 'موهيتو أزرق فوار مع النعناع وشرائح الليمون.', descEn: 'Vibrant blue citrus mojito with fresh mint and lime.' },
    { id: 'strawberry-mojito', category: 'mojito', ar: 'موهيتو فراولة', en: 'Strawberry Mojito', price: 11, kcal: 175, descAr: 'موهيتو فوار بنكهة الفراولة الطازجة والنعناع.', descEn: 'Sparkling strawberry mojito muddled with fresh mint.' },
    { id: 'peach-mojito', category: 'mojito', ar: 'موهيتو خوخ', en: 'Peach Mojito', price: 11, kcal: 170, descAr: 'موهيتو منعش بنكهة الخوخ والليمون.', descEn: 'Crisp sparkling mojito infused with sweet peach.' },
    { id: 'passion-fruit-mojito', category: 'mojito', ar: 'موهيتو باشن فروت', en: 'Passion Fruit Mojito', price: 11, kcal: 180, descAr: 'موهيتو استوائي بنكهة الباشن فروت المنعشة.', descEn: 'Tropical passion fruit sparkling mojito with lime and mint.' },
    { id: 'mango-mojito', category: 'mojito', ar: 'موهيتو مانجو', en: 'Mango Mojito', price: 12, kcal: 190, descAr: 'موهيتو فوار غني بنكهة المانجو الاستوائية.', descEn: 'Refreshing sparkling mojito blended with juicy mango.' }
  ]
};

const UI_TEXT = {
  ar: {
    brandName: 'مزاج فال',
    brandSub: 'الرياض • مقهى مختص',
    vat: ' الأسعار شاملة ضريبة القيمة المضافة 15%',
    vatShort: 'شامل الضريبة 15%',
    heroTitle: 'مزاجك ببدأ من هِنا',
    heroSubtitleHtml: 'تشكيلة منتقاة من القهوة المختصة، الجبنة السودانية الأصيلة،<br class="sm:hidden" /> والمشروبات المنعشة المحضّرة بعناية لكل لحظة.',
    searchPlaceholder: 'ابحث عن مشروبك المفضل...',
    allCategory: 'الكل',
    currency: 'ريال',
    kcal: 'سعرة',
    signature: 'اختيار مزاج فال',
    emptyTitle: 'لا توجد نتائج مطابقة',
    emptySub: 'جرّب البحث بكلمة أخرى أو تصفّح جميع التصنيفات.',
    resetBtn: 'عرض كل الأصناف',
    footerBrand: 'مزاج فال',
    footerLocation: 'الرياض • مقهى مختص',
    followUs: 'تابعنا على',
    langToggle: 'EN'
  },
  en: {
    brandName: 'Mazaj Fal',
    brandSub: 'Riyadh • Specialty Café',
    vat: ' prices  inclusive of 15% VAT',
    vatShort: '15% VAT Included',
    heroTitle: 'Your Mood Starts Here',
    heroSubtitleHtml: 'A curated selection of specialty coffee, authentic Sudanese Jabana,<br class="sm:hidden" /> and refreshing signature drinks crafted for every moment.',
    searchPlaceholder: 'Search your favorite drink...',
    allCategory: 'All',
    currency: 'SAR',
    kcal: 'kcal',
    signature: 'Signature',
    emptyTitle: 'No matching items found',
    emptySub: 'Try another keyword or browse all categories.',
    resetBtn: 'Show All Items',
    footerBrand: 'Mazaj Fal',
    footerLocation: 'Riyadh • Specialty Café',
    followUs: 'Follow Us',
    langToggle: 'AR'
  }
};

let state = {
  lang: 'ar',
  activeCategory: 'all',
  searchQuery: '',
  menuData: FALLBACK_MENU
};

let activeSplashTimer = null;
let sectionObserver = null;
let isProgrammaticScroll = false;
let programmaticScrollTimer = null;

function renderVatTicker() {
  const track = document.getElementById('vatTickerTrack');
  if (!track) return;
  const vatText = UI_TEXT[state.lang].vat;
  const dot = `<span class="inline-block w-1.5 h-1.5 rounded-full bg-[#f3e3c8]/75 mx-6 align-middle" aria-hidden="true"></span>`;
  const chunk = `<span class="inline-flex items-center">${vatText}${dot}</span>`;
  track.innerHTML = chunk.repeat(8);
}

function buildSplashMarkup() {
  return `
    <div id="splashScreen"
         class="splash-curtain fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#13332f] text-[#e6f1eb] cursor-pointer select-none overflow-hidden"
         role="dialog" aria-modal="true" aria-labelledby="splashTitle">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(6,20,18,0.6)_100%)]"></div>
        <div class="absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#e6f1eb]/8 blur-3xl"></div>
        <div class="absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-emerald-300/8 blur-3xl"></div>
        <div class="absolute inset-0 opacity-[0.04]"
             style="background-image: radial-gradient(#e6f1eb 0.75px, transparent 0.75px); background-size: 18px 18px;"></div>
      </div>

      <div id="splashParallax" class="relative z-10 flex flex-col items-center text-center px-6 transition-transform duration-150 ease-out will-change-transform">
        <div class="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-3" aria-hidden="true">
          <div class="splash-cup-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-40 sm:h-40 rounded-full blur-2xl"></div>

          <svg class="cup-motion relative z-10 w-28 h-28 sm:w-32 sm:h-32 text-[#e6f1eb] drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
               viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="cupBodyClip">
                <path d="M28 52H84V74C84 89.464 71.464 102 56 102C40.536 102 28 89.464 28 74V52Z" />
              </clipPath>
              <linearGradient id="coffeeFillGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d8a86a" />
                <stop offset="45%" stop-color="#7c4a2d" />
                <stop offset="100%" stop-color="#3e2214" />
              </linearGradient>
            </defs>

            <path class="steam-line" d="M44 40C40 32 48 26 44 17" stroke="#f3e3c8" stroke-width="2.6" stroke-linecap="round" />
            <path class="steam-line steam-line-2" d="M57 38C53 29 62 22 57 12" stroke="#e6f1eb" stroke-width="2.6" stroke-linecap="round" />
            <path class="steam-line steam-line-3" d="M70 40C66 32 74 26 70 18" stroke="#f3e3c8" stroke-width="2.6" stroke-linecap="round" />

            <g clip-path="url(#cupBodyClip)">
              <g class="coffee-wave-rise">
                <path class="coffee-wave-shift"
                      d="M16 62 Q 24 56, 32 62 T 48 62 T 64 62 T 80 62 T 96 62 T 112 62 V110 H16 Z"
                      fill="url(#coffeeFillGrad)" />
                <path class="coffee-wave-shift"
                      d="M16 64 Q 24 68, 32 64 T 48 64 T 64 64 T 80 64 T 96 64 T 112 64"
                      stroke="#f3e3c8" stroke-opacity="0.5" stroke-width="1.5" fill="none" />
              </g>
            </g>

            <path d="M28 52H84V74C84 89.464 71.464 102 56 102C40.536 102 28 89.464 28 74V52Z"
                  stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M84 58H90C96.6274 58 102 63.3726 102 70C102 76.6274 96.6274 82 90 82H82"
                  stroke="currentColor" stroke-width="3.2" stroke-linecap="round" />
            <path d="M20 107H92" stroke="#f3e3c8" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round" />
          </svg>
        </div>

       <div class="splash-reveal">
          <h1 id="splashTitle"
              class="font-logo-ar text-6xl sm:text-7xl md:text-8xl font-bold leading-snug tracking-normal drop-shadow-[0_6px_28px_rgba(0,0,0,0.3)]">
            مزاج فال
          </h1>
          <p dir="ltr"
             class="font-en text-base sm:text-lg md:text-xl font-semibold uppercase tracking-[0.65em] sm:tracking-[0.75em] pl-[0.65em] sm:pl-[0.75em] text-[#f3e3c8]/90 mt-10 sm:mt-12">
            MAZAJ FAL
          </p>
        </div>

       
      </div>
    </div>
  `;
}

function renderHeaderCup() {
  const host = document.getElementById('headerCupHost');
  if (!host) return;

  host.innerHTML = `
    <svg class="w-full h-full text-brand dark:text-brand-light drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
         viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="headerCupBodyClip">
          <path d="M28 52H84V74C84 89.464 71.464 102 56 102C40.536 102 28 89.464 28 74V52Z" />
        </clipPath>
        <linearGradient id="headerCoffeeFillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d8a86a" />
          <stop offset="45%" stop-color="#7c4a2d" />
          <stop offset="100%" stop-color="#3e2214" />
        </linearGradient>
      </defs>

      <path class="steam-line" d="M44 40C40 32 48 26 44 17" stroke="#c79a5b" stroke-width="3" stroke-linecap="round" />
      <path class="steam-line steam-line-2" d="M57 38C53 29 62 22 57 12" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      <path class="steam-line steam-line-3" d="M70 40C66 32 74 26 70 18" stroke="#c79a5b" stroke-width="3" stroke-linecap="round" />

      <g clip-path="url(#headerCupBodyClip)">
        <g class="coffee-wave-rise">
          <path class="coffee-wave-shift"
                d="M16 62 Q 24 56, 32 62 T 48 62 T 64 62 T 80 62 T 96 62 T 112 62 V110 H16 Z"
                fill="url(#headerCoffeeFillGrad)" />
          <path class="coffee-wave-shift"
                d="M16 64 Q 24 68, 32 64 T 48 64 T 64 64 T 80 64 T 96 64 T 112 64"
                stroke="#f3e3c8" stroke-opacity="0.55" stroke-width="1.6" fill="none" />
        </g>
      </g>

      <path d="M28 52H84V74C84 89.464 71.464 102 56 102C40.536 102 28 89.464 28 74V52Z"
            stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" />
      <path d="M84 58H90C96.6274 58 102 63.3726 102 70C102 76.6274 96.6274 82 90 82H82"
            stroke="currentColor" stroke-width="3.6" stroke-linecap="round" />
      <path d="M20 107H92" stroke="#c79a5b" stroke-width="3.4" stroke-linecap="round" />
    </svg>
  `;
}

function playSplash() {
  const host = document.getElementById('splashHost');
  if (!host) return;
  if (activeSplashTimer) clearTimeout(activeSplashTimer);

  host.innerHTML = buildSplashMarkup();
  const splash = document.getElementById('splashScreen');
  const parallax = document.getElementById('splashParallax');
  let dismissed = false;

  const handleMove = (clientX, clientY) => {
    if (!parallax || dismissed) return;
    const dx = (clientX / window.innerWidth - 0.5) * 18;
    const dy = (clientY / window.innerHeight - 0.5) * 14;
    parallax.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
  const onTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const dismiss = (e) => {
    if (dismissed) return;
    dismissed = true;
    if (activeSplashTimer) clearTimeout(activeSplashTimer);

    if (e && typeof e.clientX === 'number') {
      const ripple = document.createElement('span');
      ripple.className = 'splash-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      splash.appendChild(ripple);
    }

    splash.removeEventListener('mousemove', onMouseMove);
    splash.removeEventListener('touchmove', onTouchMove);

    setTimeout(() => {
      splash.classList.add('is-exiting');
      setTimeout(() => {
        if (host.contains(splash)) splash.remove();
      }, 700);
    }, e ? 130 : 0);
  };

  splash.addEventListener('mousemove', onMouseMove, { passive: true });
  splash.addEventListener('touchmove', onTouchMove, { passive: true });
  splash.addEventListener('click', dismiss);

  activeSplashTimer = setTimeout(() => dismiss(null), 3000);
}

function getCategorySVG(category) {
  const svgs = {
    'v60': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14h32L36 32v6h-8v-6L16 14z"/><path d="M22 38h20l4 14a4 4 0 01-4 4H22a4 4 0 01-4-4l4-14z"/><path d="M32 38v6"/></svg>`,
    'hot-coffee': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26h28v14a12 12 0 01-12 12h-4a12 12 0 01-12-12V26z"/><path d="M42 29h4a6 6 0 010 12h-4"/><path d="M22 18c0-3 2-4 2-7M30 18c0-3 2-4 2-7"/></svg>`,
    'jabana': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="40" r="14"/><path d="M28 26l1-12h6l1 12"/><path d="M44 35c5-2 7 3 5 8-1 3-4 4-6 4"/><path d="M26 14h12"/></svg>`,
    'tea': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 24h28v16a10 10 0 01-10 10h-8a10 10 0 01-10-10V24z"/><path d="M44 28h4a5 5 0 010 10h-4"/><path d="M28 24v12"/><rect x="24" y="36" width="8" height="8" rx="1.5"/></svg>`,
    'warm': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28h32l-3 20a6 6 0 01-6 5H25a6 6 0 01-6-5l-3-20z"/><path d="M22 20c0-3 2-4 2-7M32 19c0-3 2-4 2-7M42 20c0-3 2-4 2-7"/></svg>`,
    'cold': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20h24l-3 32a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-32z"/><path d="M18 20h28"/><path d="M35 8l-3 12"/><rect x="26" y="30" width="7" height="7" rx="1.5" transform="rotate(12 26 30)"/><rect x="33" y="40" width="6" height="6" rx="1.5" transform="rotate(-10 33 40)"/></svg>`,
    'frappuccino': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 26h24l-3 26a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-26z"/><path d="M20 26a12 12 0 0124 0"/><path d="M34 8l-2 10"/></svg>`,
    'juices': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 20h22l-3 32a4 4 0 01-4 4h-8a4 4 0 01-4-4l-3-32z"/><circle cx="43" cy="20" r="6"/><path d="M30 10l2 10"/></svg>`,
    'mojito': `<svg class="w-20 h-20 text-brand dark:text-brand-mint opacity-85" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 18h24l-3 34a4 4 0 01-4 4H27a4 4 0 01-4-4l-3-34z"/><path d="M26 32c3-4 8-4 10 0-3 4-8 4-10 0z"/><circle cx="36" cy="43" r="2"/><circle cx="29" cy="46" r="1.5"/><path d="M38 10l-3 8"/></svg>`
  };
  return svgs[category] || svgs['hot-coffee'];
}

function initTheme() {
  const saved = localStorage.getItem('mazajfal_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('mazajfal_theme', isDark ? 'dark' : 'light');
}

function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  const muteBtn = document.getElementById('videoMuteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const unmuteIcon = document.getElementById('unmuteIcon');

  if (!video || !muteBtn) return;

  const hideVideo = () => {
    video.classList.add('hidden');
    muteBtn.classList.add('hidden');
  };

  video.addEventListener('error', hideVideo);
  const source = video.querySelector('source');
  if (source) source.addEventListener('error', hideVideo);

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteIcon.classList.toggle('hidden', !video.muted);
    unmuteIcon.classList.toggle('hidden', video.muted);
  });
}

async function loadMenuData() {
  try {
    const res = await fetch('./menu.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('menu.json not found');
    const json = await res.json();
    if (json && Array.isArray(json.categories) && Array.isArray(json.items)) {
      state.menuData = json;
    }
  } catch (err) {
    state.menuData = FALLBACK_MENU;
  }
  renderAll();
}

function applyLanguage() {
  const t = UI_TEXT[state.lang];
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setHtml = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = val;
  };

  renderVatTicker();
  setText('brandNameHeader', t.brandName);
  setText('langToggleBtn', t.langToggle);
  setText('heroTitle', t.heroTitle);
  setHtml('heroSubtitle', t.heroSubtitleHtml);
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.placeholder = t.searchPlaceholder;
  setText('emptyTitle', t.emptyTitle);
  setText('emptySub', t.emptySub);
  setText('resetFilterBtn', t.resetBtn);
  setText('footerBrand', t.footerBrand);
  setText('footerLocation', t.footerLocation);
  setText('footerVatText', t.vat);
  setText('followUsLabel', t.followUs);
}

function setActiveCategoryChip(catId, shouldScrollChip = true) {
  const bar = document.getElementById('categoryBar');
  if (!bar) return;

  state.activeCategory = catId;

  bar.querySelectorAll('button[data-cat]').forEach(btn => {
    const active = btn.dataset.cat === catId;
    btn.setAttribute('aria-selected', active);

    btn.className = active
      ? 'shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 bg-brand text-brand-light shadow-md shadow-brand/20'
      : 'shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 bg-white dark:bg-brand-card text-brand/80 dark:text-brand-light/80 border border-brand/10 dark:border-brand-border hover:border-brand/40';

    if (active && shouldScrollChip) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function initScrollSpy() {
  if (sectionObserver) sectionObserver.disconnect();

  const sections = document.querySelectorAll('#menuContainer > div[id^="cat-"]');
  if (sections.length === 0) return;

  sectionObserver = new IntersectionObserver((entries) => {
    if (isProgrammaticScroll || state.searchQuery.trim() !== '') return;

    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (visible.length > 0) {
      const catId = visible[0].target.id.replace('cat-', '');
      if (state.activeCategory !== catId) {
        setActiveCategoryChip(catId, true);
      }
    }
  }, {
    rootMargin: '-190px 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(sec => sectionObserver.observe(sec));
}

function scrollToCategorySection(catId) {
  const targetSection = document.getElementById(`cat-${catId}`);
  if (!targetSection) return;

  isProgrammaticScroll = true;
  if (programmaticScrollTimer) clearTimeout(programmaticScrollTimer);

  setActiveCategoryChip(catId, true);
  targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  programmaticScrollTimer = setTimeout(() => {
    isProgrammaticScroll = false;
  }, 750);
}

function renderCategories() {
  const t = UI_TEXT[state.lang];
  const bar = document.getElementById('categoryBar');
  const heroQuick = document.getElementById('heroQuickLinks');

  const allCats = [{ id: 'all', ar: t.allCategory, en: t.allCategory }, ...state.menuData.categories];

  bar.innerHTML = allCats.map(cat => {
    const active = state.activeCategory === cat.id;
    const label = state.lang === 'ar' ? cat.ar : cat.en;
    return `
      <button type="button"
              data-cat="${cat.id}"
              role="tab"
              aria-selected="${active}"
              class="shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-brand text-brand-light shadow-md shadow-brand/20'
                  : 'bg-white dark:bg-brand-card text-brand/80 dark:text-brand-light/80 border border-brand/10 dark:border-brand-border hover:border-brand/40'
              }">
        ${label}
      </button>
    `;
  }).join('');

  const quickIds = ['v60', 'hot-coffee', 'jabana', 'cold'];
  heroQuick.innerHTML = state.menuData.categories
    .filter(c => quickIds.includes(c.id))
    .map(cat => {
      const label = state.lang === 'ar' ? cat.ar : cat.en;
      return `
        <button type="button" data-jump="${cat.id}"
                class="px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-light/15 hover:bg-brand-light hover:text-brand border border-brand-light/25 backdrop-blur-md transition">
          ${label}
        </button>
      `;
    }).join('');

  bar.querySelectorAll('button[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCat = btn.dataset.cat;
      if (state.searchQuery.trim() !== '') {
        state.searchQuery = '';
        document.getElementById('searchInput').value = '';
        renderMenu();
      }

      if (targetCat === 'all') {
        isProgrammaticScroll = true;
        if (programmaticScrollTimer) clearTimeout(programmaticScrollTimer);
        setActiveCategoryChip('all', true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        programmaticScrollTimer = setTimeout(() => { isProgrammaticScroll = false; }, 750);
        return;
      }

      scrollToCategorySection(targetCat);
    });
  });

  heroQuick.querySelectorAll('button[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCat = btn.dataset.jump;
      if (state.searchQuery.trim() !== '') {
        state.searchQuery = '';
        document.getElementById('searchInput').value = '';
        renderMenu();
      }
      scrollToCategorySection(targetCat);
    });
  });
}

function renderMenu() {
  const container = document.getElementById('menuContainer');
  const emptyState = document.getElementById('emptyState');
  const t = UI_TEXT[state.lang];
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.menuData.items.filter(item => {
    if (!q) return true;
    return (
      item.ar.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q) ||
      (item.descAr && item.descAr.toLowerCase().includes(q)) ||
      (item.descEn && item.descEn.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    if (sectionObserver) sectionObserver.disconnect();
    return;
  }
  emptyState.classList.add('hidden');

  const visibleCategories = state.menuData.categories.filter(cat =>
    filtered.some(item => item.category === cat.id)
  );

  container.innerHTML = visibleCategories.map(cat => {
    const catItems = filtered.filter(i => i.category === cat.id);
    const catTitle = state.lang === 'ar' ? cat.ar : cat.en;
const cardsHtml = catItems.map((item, idx) => {
      const name = state.lang === 'ar' ? item.ar : item.en;
      const desc = state.lang === 'ar' ? item.descAr : item.descEn;
      const isFeatured = Boolean(item.featured);
      const imgPath = `./assets/items/${item.id}.webp`;

      return `
        <article data-item-id="${item.id}"
                 tabindex="0"
                 role="button"
                 class="card-enter group relative cursor-pointer overflow-hidden rounded-3xl ${
                   isFeatured
                     ? 'md:col-span-2 min-h-[260px] sm:min-h-[300px]'
                     : 'min-h-[280px] sm:min-h-[320px]'
                 } bg-[#13332f] border border-brand/15 dark:border-brand-border hover:shadow-2xl hover:shadow-brand/20 dark:hover:shadow-black/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-end p-5"
                 style="animation-delay: ${Math.min(idx * 35, 250)}ms">

          <!-- صورة الخلفية الكاملة -->
          <img src="${imgPath}"
               alt="${name}"
               loading="lazy"
               class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
               onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />

          <!-- Fallback SVG لو الصورة مش موجودة -->
          <div class="hidden absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#13332f] via-brand to-[#276058] opacity-90">
            <div class="scale-125 opacity-60">${getCategorySVG(item.category)}</div>
          </div>

          <!-- طبقة التدرج الغامق لوضوح النص -->
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081715]/95 via-[#0d2421]/50 to-transparent"></div>

          <!-- شارة اختيار مزاج فال -->
          ${isFeatured ? `
            <span class="absolute top-4 rtl:right-4 ltr:left-4 z-10 px-3 py-1 rounded-full bg-brand/90 backdrop-blur-md text-brand-light border border-brand-light/20 text-[11px] font-semibold shadow-sm">
              ${t.signature}
            </span>
          ` : ''}

          <!-- المحتوى فوق الصورة -->
          <div class="relative z-10 flex flex-col justify-end">
            <div>
              <h3 class="font-bold text-lg sm:text-xl text-white group-hover:text-brand-mint transition-colors leading-snug drop-shadow-sm">
                ${name}
              </h3>
              <p class="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2 leading-relaxed">
                ${desc}
              </p>
            </div>

            <div class="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-white/15">
              <div class="flex items-baseline gap-1 text-brand-mint">
                <span class="text-lg sm:text-xl font-bold">${item.price}</span>
                <span class="text-xs font-semibold opacity-90">${t.currency}</span>
              </div>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/15 backdrop-blur-md text-[11px] font-medium text-white border border-white/10">
                ${item.kcal} ${t.kcal}
              </span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="scroll-mt-44 sm:scroll-mt-48" id="cat-${cat.id}">
        <div class="flex items-center gap-3 mb-4">
          <h2 class="text-xl sm:text-2xl font-bold text-brand dark:text-brand-light shrink-0">${catTitle}</h2>
          <div class="h-px flex-1 bg-gradient-to-r from-brand/25 via-brand/10 to-transparent dark:from-brand-mint/25 dark:via-brand-border dark:to-transparent"></div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-light dark:bg-brand-card text-brand dark:text-brand-mint">
            ${catItems.length}
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('article[data-item-id]').forEach(card => {
    const openHandler = () => {
      const item = state.menuData.items.find(i => i.id === card.dataset.itemId);
      if (item) openModal(item);
    };
    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });
  });

  initScrollSpy();
}

function openModal(item) {
  const t = UI_TEXT[state.lang];
  const modal = document.getElementById('itemModal');
  const panel = document.getElementById('modalPanel');
  const cat = state.menuData.categories.find(c => c.id === item.category);

  const name = state.lang === 'ar' ? item.ar : item.en;
  const desc = state.lang === 'ar' ? item.descAr : item.descEn;
  const catLabel = cat ? (state.lang === 'ar' ? cat.ar : cat.en) : '';

  document.getElementById('modalCategory').textContent = catLabel;
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalPrice').textContent = `${item.price} ${t.currency}`;
  document.getElementById('modalCalories').textContent = `${item.kcal} ${t.kcal}`;
  document.getElementById('modalVatNote').textContent = t.vatShort;

  const badge = document.getElementById('modalFeaturedBadge');
  if (item.featured) {
    badge.textContent = t.signature;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

const media = document.getElementById('modalMediaContainer');
  media.innerHTML = `
    <img src="./assets/items/${item.id}.webp"
         alt="${name}"
         class="w-full h-full object-cover object-center"
         onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
    <div class="hidden flex items-center justify-center w-full h-full scale-125 p-4">
      ${getCategorySVG(item.category)}
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    panel.classList.remove('scale-95', 'opacity-0');
    panel.classList.add('scale-100', 'opacity-100');
  });
}

function closeModal() {
  const modal = document.getElementById('itemModal');
  const panel = document.getElementById('modalPanel');
  modal.classList.add('opacity-0');
  panel.classList.remove('scale-100', 'opacity-100');
  panel.classList.add('scale-95', 'opacity-0');

  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }, 220);
}

function renderAll() {
  applyLanguage();
  renderCategories();
  renderMenu();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderHeaderCup();
  playSplash();
  initHeroVideo();
  loadMenuData();

  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);

  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    renderAll();
  });

  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderCategories();
    renderMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
  document.getElementById('itemModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});