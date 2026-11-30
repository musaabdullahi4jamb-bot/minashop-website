const bagCount = document.querySelector('#bag-count');
const toast = document.querySelector('.toast');
const bagPanel = document.querySelector('#bag-panel');
const bagItems = document.querySelector('#bag-items');
const bagTotal = document.querySelector('#bag-total');
const bagTotalLabel = document.querySelector('.bag-total-row span');
const bagOverlay = document.querySelector('.bag-overlay');
const bagButton = document.querySelector('.bag-button');
const bagClose = document.querySelector('.bag-close');
const paymentDetails = document.querySelector('#payment-details');
const cardForm = document.querySelector('#card-form');
const cardMessage = document.querySelector('#card-message');
let selectedPaymentMethod = 'card';
let selectedCurrency = 'NGN';
let bag = JSON.parse(localStorage.getItem('minashop-bag') || '[]');
const paymentStep = document.querySelector('.payment-step');
const bagItemsSection = document.querySelector('.bag-items-section');
const bagSummary = document.querySelector('.bag-summary');
const stepIndicator = document.createElement('div');
stepIndicator.className = 'bag-step-indicator';
stepIndicator.innerHTML = '<span class="active" data-step-label="items">1 Items</span><span data-step-label="payment">2 Payment</span>';
bagPanel.querySelector('.bag-panel-header').after(stepIndicator);
paymentStep.hidden = true;
const proceedPayment = document.createElement('button');
proceedPayment.className = 'button button-dark proceed-payment';
proceedPayment.type = 'button';
proceedPayment.innerHTML = 'Proceed to payment <span>→</span>';
bagSummary.insertBefore(proceedPayment, paymentStep);
const backToItems = document.createElement('button');
backToItems.className = 'back-to-items';
backToItems.type = 'button';
backToItems.textContent = '← Back to items';
paymentStep.prepend(backToItems);

const currencyConfig = {
	NGN: { locale: 'en-NG', symbol: '₦', rate: 1 },
	USD: { locale: 'en-US', symbol: '$', rate: 1600 },
	GBP: { locale: 'en-GB', symbol: '£', rate: 2000 }
};
const formatNaira = (value) => `₦${value.toLocaleString('en-NG')}`;
const formatCurrency = (nairaValue) => {
	const currency = currencyConfig[selectedCurrency];
	const converted = nairaValue / currency.rate;
	const options = { maximumFractionDigits: selectedCurrency === 'NGN' ? 0 : 2, minimumFractionDigits: selectedCurrency === 'NGN' ? 0 : 2 };
	return `${currency.symbol}${converted.toLocaleString(currency.locale, options)}`;
};
const parsePrice = (value) => Number((value.match(/₦\s*[\d,]+/) || ['₦0'])[0].replace(/[^0-9]/g, ''));
const saveBag = () => localStorage.setItem('minashop-bag', JSON.stringify(bag));
const makeSampleProducts = (names, variants, firstPrice, priceStep, images, category, prices) => names.map((name, index) => [
	name,
	variants[index % variants.length],
	prices ? prices[index] : firstPrice + index * priceStep,
	makeCatalogImage(category, index) || images[index % images.length]
]);
const makeCatalogImage = (category, index) => `assets/products/${category}/${String(index + 1).padStart(2, '0')}.jpg`;
const makePerfumeImage = (filename) => `assets/products/perfumes/30-pack/${filename}`;
const makeHighResPerfumeImage = (filename) => `assets/products/perfumes/30-pack/high-res/${filename}`;
const makeLipProductImage = (filename) => `assets/products/lipglosses/marketplace/${filename}`;
const makeBagImage = (index) => `assets/products/bags/${String(index + 1).padStart(2, '0')}.jpeg`;
const makeSlipperImage = (index) => `assets/products/slippers/${String(index + 1).padStart(2, '0')}.jpeg`;
const makeShoeImage = (index) => `assets/products/shoes/${String(index + 1).padStart(2, '0')}.jpeg`;
const catalog = document.querySelector('.product-grid');
const cardTemplates = [...catalog.querySelectorAll('.product-card')];
const collections = [
	{ id: 'perfumes', title: 'Perfumes', intro: 'A new edit of popular designer and Arabic fragrances', products: [
		['Lattafa Yara', 'Sweet floral fragrance', 35000, makeHighResPerfumeImage('01-Lattafa-Yara.jpg')],
		['Lattafa Khamrah', 'Warm gourmand fragrance', 45000, 'assets/products/perfumes/02-khamrah-hd.jpg'],
		['Dior Sauvage', 'Fresh woody fragrance', 265000, 'assets/products/perfumes/03-sauvage-hd.jpg'],
		['Club de Nuit Intense', 'Woody citrus fragrance', 87500, makeHighResPerfumeImage('04-Club-de-Nuit-Intense.jpg')],
		['Rasasi Hawas', 'Fresh aquatic fragrance', 92500, makeHighResPerfumeImage('05-Rasasi-Hawas.jpg')],
		['Lattafa Asad', 'Warm spicy fragrance', 34000, 'assets/products/perfumes/06-asad-hd.jpg'],
		['Baccarat Rouge 540', 'Amber floral fragrance', 650000, 'assets/products/perfumes/07-rouge-540-hd.jpg'],
		['Versace Eros', 'Fresh aromatic fragrance', 170000, makeHighResPerfumeImage('08-Versace-Eros.png')],
		['Lattafa Nebras', 'Sweet gourmand fragrance', 42500, makeHighResPerfumeImage('09-Lattafa-Nebras.jpg')],
		['Afnan 9 PM', 'Eau de Parfum · 100 ml', 65000, makeHighResPerfumeImage('10-Afnan-9PM.jpg')],
		['YSL Libre', 'Floral fragrance', 235000, makeHighResPerfumeImage('11-YSL-Libre.jpg'), 'Est. ₦235,000'],
		['Good Girl', 'Floral fragrance', 260000, makeHighResPerfumeImage('12-Good-Girl.jpg'), 'Est. ₦260,000'],
		['La Vie Est Belle', 'Sweet floral fragrance', 235000, makeHighResPerfumeImage('13-La-Vie-Est-Belle.jpg'), 'Est. ₦235,000'],
		['1 Million', 'Warm spicy fragrance', 210000, makeHighResPerfumeImage('15-1-Million.png'), 'Est. ₦210,000'],
		['Versace Dylan Blue', 'Fresh aromatic fragrance', 175000, makeHighResPerfumeImage('16-Versace-Dylan-Blue.jpg'), 'Est. ₦175,000'],
		['Tom Ford Oud Wood', 'Woody oud fragrance', 650000, makeHighResPerfumeImage('19-Tom-Ford-Oud-Wood.png'), 'Est. ₦650,000'],
		['JPG Scandal', 'Sweet fragrance', 220000, makeHighResPerfumeImage('20-JPG-Scandal.jpg'), 'Est. ₦220,000'],
		['Lattafa Fakhar Rose', 'Floral fragrance', 36000, makeHighResPerfumeImage('22-Lattafa-Fakhar-Rose.png'), 'Est. ₦36,000'],
		['Ameer Al Oudh Intense Oud', 'Sweet oud fragrance', 38000, makeHighResPerfumeImage('23-Ameer-Al-Oudh-Intense-Oud.jpg'), 'Est. ₦38,000'],
		['Shaghaf Oud', 'Rich oud fragrance', 110000, makeHighResPerfumeImage('24-Shaghaf-Oud.jpg'), 'Est. ₦110,000'],
		['Detour Noir', 'Warm woody fragrance', 65000, makeHighResPerfumeImage('25-Detour-Noir.jpg'), 'Est. ₦65,000'],
		['Qaed Al Fursan', 'Fresh fruity fragrance', 38000, makeHighResPerfumeImage('26-Qaed-Al-Fursan.jpg'), 'Est. ₦38,000'],
		['Afnan Supremacy Collector’s Edition', 'Fresh woody fragrance', 115000, makeHighResPerfumeImage('29-Afnan-Supremacy-Collectors-Edition.png'), 'Est. ₦115,000'],
		['Ahmed Al Maghribi Brulee', 'Sweet gourmand fragrance', 95000, makeHighResPerfumeImage('30-Ahmed-Al-Maghribi-Brulee.jpg'), 'Est. ₦95,000']
	] },
	{ id: 'jewelry', title: 'Jewelry', intro: 'Everyday jewelry and statement watch styles', products: [
		['Gold-Tone Chain Bracelet Set', 'Layered chains · Fashion jewelry', 12000, makeCatalogImage('jewelry', 15)],
		['Charm Foot Chain Anklet', 'Anklet + toe chain · Gold-tone', 8500, makeCatalogImage('jewelry', 16)],
		['Crystal Hand Chain', 'Wrist-to-finger chain · Crystal accents', 12500, makeCatalogImage('jewelry', 17)],
		['Ring-to-Wrist Hand Chain', 'Linked ring and bracelet · Gold-tone', 12500, makeCatalogImage('jewelry', 18)],
		['Charm Anklet Styles (Assorted)', 'Assorted designs · Price per style', 8000, makeCatalogImage('jewelry', 19)],
		['Long Crystal Pendant Necklace', 'Long drop necklace · Crystal accents', 15000, makeCatalogImage('jewelry', 20)],
		['Classic Bracelet Watch (Assorted)', 'Assorted dial styles · Price per watch', 18000, makeCatalogImage('jewelry', 21)],
		['Gold-Tone Statement Watch', 'Watch styled with bracelets · Single watch', 22000, makeCatalogImage('jewelry', 22)],
		['Pink-Dial Bracelet Watch', 'Silver-tone link strap · Pink dial', 22000, makeCatalogImage('jewelry', 23)],
		['Oval Green-Dial Watch', 'Green dial · Two-tone style', 25000, makeCatalogImage('jewelry', 24)],
		['Teardrop-Dial Watch (Assorted Colors)', 'Assorted strap colors · Price per watch', 18000, makeCatalogImage('jewelry', 25)],
		['Silver Coil-Band Watch', 'Stretch bracelet strap · Assorted dial colors', 18000, makeCatalogImage('jewelry', 26)],
		['Gold-Tone Square-Dial Watch', 'Square dial · Bracelet-style strap', 20000, makeCatalogImage('jewelry', 27)]
	] },
	{ id: 'bags', title: 'Bags', intro: 'New bag arrivals, photographed in-store', products: [
		['Zara', 'Dark brown · Belted shoulder bag', 25000, makeBagImage(0)],
		['Bottega Veneta', 'Woven styles · Assorted colours', 30000, makeBagImage(1)],
		['Chanel', 'Quilted styles · Assorted colours', 28000, makeBagImage(2)],
		['PEDRO', 'Black · Structured top handle', 25000, makeBagImage(3)],
		['Coach', 'Quilted chain bag · Assorted colours', 28000, makeBagImage(4)],
		['Miu Miu', 'Quilted mini bags · Assorted colours', 15000, makeBagImage(5)],
		['A Minimalist Hobo-Style Bag (Black)', 'Black · Minimal shoulder bag', 15000, makeBagImage(6)],
		['A Minimalist Hobo-Style Bag (Red)', 'Red · Minimal shoulder bag', 15000, makeBagImage(7)],
		['Mini Kelly Bag', 'Structured top-handle · Assorted colours', 29000, makeBagImage(8)],
		['Michael Kors', 'Blush patterned tote', 25000, makeBagImage(9)],
		['Gucci', 'Monogram mini crossbody', 26000, makeBagImage(10)],
		['Fashion & Bags', 'Structured mini bag · Assorted colours', 18000, makeBagImage(11)],
		['Michael Kors', 'Brown patterned tote', 25000, makeBagImage(12)],
		['Brown Ostrich-Embossed Kelly-Style Top-Handle Handbag', 'Colourful silk twilly scarf', 30000, makeBagImage(13)],
		['Dior', 'Black textured top-handle bag', 25000, makeBagImage(14)],
		['Assorted Colors Kelly Bag', 'Top-handle · Assorted colours', 30000, makeBagImage(15)]
	] },
	{ id: 'shoes', title: 'Shoes', intro: 'A fresh edit of heels, flats, and occasion styles', products: [
		['Burgundy Starlight Crystal Heels', 'Burgundy · Crystal ankle straps', 48000, makeShoeImage(0)],
		['Midnight Sparkle Evening Sandals', 'Black · Beaded straps', 45000, makeShoeImage(1)],
		['Noir Pointed Slingback Heels', 'Black · Gold-tone pointed toe', 42000, makeShoeImage(2)],
		['Merlot Buckle Slingback Pumps', 'Burgundy · Buckle detail', 36000, makeShoeImage(3)],
		['Blush Petal Bow Flats', 'Blush pink · Bow detail', 35000, makeShoeImage(4)],
		['Cloud White Occasion Heels', 'White · Sculpted heel', 30000, makeShoeImage(5)],
		['Ruby Gloss Slingback Pumps', 'Red · Patent-look finish', 38000, makeShoeImage(6)],
		['Monochrome Muse Court Heels', 'Black and white · Pointed toe', 35000, makeShoeImage(7)],
		['Cocoa Suede Bow Mules', 'Brown · Soft bow detail', 32000, makeShoeImage(8)],
		['Silver Starlight Pumps', 'Silver · Pointed toe', 38000, makeShoeImage(9)],
		['Cocoa Lace Evening Heels', 'Brown · Lace and crystal detail', 35000, makeShoeImage(10)],
		['Crystal Garden Strap Heels', 'Black · Embellished ankle straps', 48000, makeShoeImage(11)],
		['Midnight Feather-Trim Heels', 'Black · Feather detail', 45000, makeShoeImage(12)],
		['Sweetheart Mary Jane Flats', 'Assorted colours · Mary Jane strap', 40000, makeShoeImage(13)],
		['Lavender Petal Bow Flats', 'Lavender · Bow detail', 35000, makeShoeImage(14)],
		['Everyday Ballet Flat Collection', 'Assorted colours · Soft flats', 25000, makeShoeImage(15)],
		['Modern Two-Tone Strap Sandals', 'Black and cream · Flat sole', 35000, makeShoeImage(16)],
		['Midnight Lace-Up Stilettos', 'Black · Pointed toe', 42000, makeShoeImage(17)],
		['Polka Dot Bow Slingbacks', 'Brown · Polka dot bow', 32000, makeShoeImage(18)]
	] },
	{ id: 'mens-slides', title: 'Slides', intro: 'Easy everyday styles, from casual to polished', products: [
		['Olive & Cream Cross-Strap Slides', 'Two-tone straps · Flat footbed', 18000, makeCatalogImage('mens-slides', 0)],
		['Tan Textured Strap Slides', 'Warm brown · Wide-band style', 17500, makeCatalogImage('mens-slides', 1)],
		['Silver Shine Slides', 'Metallic silver · Single wide strap', 18000, makeCatalogImage('mens-slides', 2)],
		['Blush Blossom Platform Slides', 'Pink · Floral strap details', 15000, makeCatalogImage('mens-slides', 3)],
		['Sage Comfort Slides', 'Sage green · Moulded footbed', 16000, makeCatalogImage('mens-slides', 4)],
		['Colour-Block Cushion Slides', 'Mint, blush and cream · Sculpted sole', 18000, makeCatalogImage('mens-slides', 5)],
		['Cream Everyday Slides', 'Cream · Textured foam', 15000, makeCatalogImage('mens-slides', 6)],
		['Royal Blue Sculpted Slides', 'Blue · Contoured sole', 15000, makeCatalogImage('mens-slides', 7)],
		['Caramel Comfort Slides', 'Warm brown · Textured footbed', 17000, makeCatalogImage('mens-slides', 8)],
		['Stone Grey Slides', 'Grey · Lightweight moulded style', 16000, makeCatalogImage('mens-slides', 9)],
		['Black Double-Band Slides', 'Black · Everyday two-strap style', 18000, makeCatalogImage('mens-slides', 10)],
		['Sky Blue Strap Slides', 'Blue · Open-toe strap style', 16000, makeCatalogImage('mens-slides', 11)],
		['Brown Beach Strap Slides', 'Brown · Casual double strap', 18000, makeCatalogImage('mens-slides', 12)],
		['Black Buckle Slides', 'Black · Twin buckle straps', 19000, makeCatalogImage('mens-slides', 13)],
		['Sand Beige Cushion Slides', 'Beige · Thick comfort sole', 16000, makeCatalogImage('mens-slides', 14)],
		['White & Cocoa Strap Slides', 'Cream and brown · Contrast straps', 18000, makeCatalogImage('mens-slides', 15)]
	] },
	{ id: 'slippers', title: 'Slippers', intro: 'Fresh styles for everyday comfort', products: [
		['Navy Serenity H-Strap Slides', 'Navy · Double strap', 45000, makeSlipperImage(0)],
		['Everyday Edit Comfort Slides', 'Black, red and neutral styles', 25000, makeSlipperImage(1)],
		['Berry Bloom Triple-Band Slides', 'Burgundy · Three padded straps', 25000, makeSlipperImage(2)],
		['Colour Pop H-Strap Slides', 'Assorted colours · Open toe', 45000, makeSlipperImage(3)],
		['Midnight Muse H Slides', 'Black · Soft footbed', 25000, makeSlipperImage(4)],
		['Berry Luxe Double-Band Slides', 'Deep berry · Flat sole', 25000, makeSlipperImage(5)],
		['Blush Crush Padded Slides', 'Blush pink · Cushioned straps', 45000, makeSlipperImage(6)],
		['Ruby & Navy Statement Slides', 'Red and navy · Embossed strap', 23000, makeSlipperImage(7)],
		['Golden Loop City Slides', 'Black · Gold-tone accents', 23000, makeSlipperImage(8)],
		['Rosé Suede Bow Slides', 'Blush pink · Soft finish', 40000, makeSlipperImage(9)],
		['Weekend Getaway Printed Slides', 'Colourful print · Flat sole', 48000, makeSlipperImage(10)],
		['Soft Steps Everyday Slides', 'Neutral tones · Multiple colours', 15000, makeSlipperImage(11)],
	] },
	{ id: 'vintage-scarf', title: 'Vintage scarf', intro: 'Vintage-inspired prints and statement scarf styles', products: [
		['Brown & Ivory Striped Head Scarf', 'Brown and ivory stripes · Head scarf', 7000, makeCatalogImage('vintage-scarf', 15)],
		['Leopard Print Scarf with Burgundy Border', 'Leopard print · Burgundy border', 9200, makeCatalogImage('vintage-scarf', 16)],
		['Blush H-Pattern Scarf', 'Blush pink and blue · Repeating H print', 8000, makeCatalogImage('vintage-scarf', 17)],
		['Multicolor Geometric Print Scarf', 'Multicolor print · Warm and cool tones', 11600, makeCatalogImage('vintage-scarf', 18)],
		...makeSampleProducts([
		'Heritage Silk Square', 'Mina Archive Scarf', 'Sunday Market Scarf', 'Retro Geo Print Scarf', 'Classic Paisley Square',
		'Soft Cotton Bandana', 'Colour Block Head Scarf', 'Vintage Garden Wrap', 'Silky Pocket Square', 'Everyday Neck Tie Scarf',
		'Art Deco Print Wrap', 'Lightweight Travel Scarf', 'Monochrome Silk Square', 'Printed Hair Wrap', 'Heritage Pattern Bandana'
	], ['Printed silk · 70 cm', 'Vintage print · Soft touch', 'Colourful print · Lightweight', 'Unisex styling · Easy to wear', 'Soft fabric · Multiple ways to style'], 8000, 1200, [
		'https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85'
	], 'vintage-scarf')
	] },
	{ id: 'lipglosses', title: 'Lip Gloss & Lipstick', intro: 'A curated mix of lip gloss, lip oil and lip-combo finds in Nigeria.', products: [
		['Lip & Co Lip Care Set (2 pcs)', 'Lip oil + lip mask · 2-piece set', 6500, makeLipProductImage('01-lip-co.jpg')],
		['Clo Fruity Lip Oil Set (4 pcs)', 'Fruity tinted lip oils · 4-piece set', 9999, makeLipProductImage('02-clo-4pcs.jpg')],
		['Karite Moisturizing Lip Gloss Oil (2 pcs)', 'Moisturizing lip gloss oil · 2-piece set', 4500, makeLipProductImage('03-karite.jpg')],
		['Art Artist Secret Lip Gloss', 'High-shine lip gloss', 7346, makeLipProductImage('04-art-artist.jpg')],
		['Mac Meiren Matte Colorless Lipgloss', 'Matte colorless lip gloss · 1 pc', 5500, makeLipProductImage('05-mac-meiren.jpg')],
		['LEAF P0EM Water-Gloss Lip Glaze', 'Water-gloss lip glaze · Shade 04', 5000, makeLipProductImage('06-leaf-poem.jpg')],
		['Star Pendant Lip Gloss', 'Star-cap gloss · 1 pc', 4000, makeLipProductImage('07-star-pendant.jpg')],
		['Four-Piece Lip Gloss Combo + Liner', 'Four glosses + one black lip liner', 8500, makeLipProductImage('08-lip-gloss-combo.jpg')],
		['Choco Lip Gloss & Liner Set', 'Three lip liners + chocolate gloss', 5200, makeLipProductImage('09-choco-gloss-combo.jpg')],
		['Ushas Lip Mask & Gloss Set (3 pcs)', 'Lip mask + gloss · 3-piece set', 5500, makeLipProductImage('10-ushas-set.jpg')]
	] }
];

catalog.innerHTML = '';
collections.forEach((collection) => {
	const group = document.createElement('section');
	group.className = 'catalog-group';
	if (collection.id === 'bags') group.classList.add('catalog-group-bags');
	group.id = `category-${collection.id}`;
	group.dataset.category = collection.id;
	group.innerHTML = `<div class="catalog-group-heading"><div><p class="eyebrow">${collection.id === 'bags' || collection.id === 'slippers' || collection.id === 'shoes' || collection.id === 'mens-slides' || collection.id === 'jewelry' ? 'Collection' : 'Minashop sample edit'}</p><h3>${collection.title}</h3></div><p>${collection.intro}</p></div><div class="category-grid"></div>`;
	const grid = group.querySelector('.category-grid');
	collection.products.forEach((product, productIndex) => {
		const card = cardTemplates[0].cloneNode(true);
		const [productName, variant, price, image, displayPrice] = product;
		card.dataset.search = `${productName} ${variant} ${collection.title}`.toLowerCase();
		card.dataset.priceType = displayPrice ? displayPrice.startsWith('Est. ') ? 'estimate' : 'range' : 'fixed';
		const productTag = card.querySelector('.product-tag');
		const hideProductTag = collection.id === 'lipglosses' || collection.id === 'jewelry' || collection.id === 'bags' || collection.id === 'slippers' || collection.id === 'shoes' || collection.id === 'mens-slides' || collection.id === 'perfumes' || collection.id === 'vintage-scarf' && productIndex < 4;
		if (hideProductTag) productTag.remove();
		else productTag.textContent = 'Sample';
		card.querySelector('h3').textContent = productName;
		card.querySelector('.product-meta p').textContent = variant;
		card.querySelector('.product-meta strong').textContent = displayPrice || formatNaira(price);
		card.querySelector('.add-button').dataset.product = productName;
		card.querySelector('img').src = image;
		card.querySelector('img').alt = collection.id === 'lipglosses' || collection.id === 'jewelry' || collection.id === 'mens-slides' || collection.id === 'vintage-scarf' && productIndex < 4 ? productName : image.endsWith('.svg') ? `Illustrative artwork for ${productName}` : collection.id === 'bags' || collection.id === 'slippers' || collection.id === 'shoes' || collection.id === 'perfumes' ? productName : `Sample ${collection.title.toLowerCase()} photo illustrating ${productName}`;
		grid.appendChild(card);
	});
	catalog.appendChild(group);
});

const carouselTrack = document.querySelector('.carousel-track');
const featuredProducts = collections.flatMap((collection) => [
	...collection.products.slice(0, 2).map((product) => ({ collection, product })),
	...collection.products.slice(2).filter(([name]) => name.startsWith('New Release:')).map((product) => ({ collection, product }))
]);
const carouselStatus = document.querySelector('.carousel-status');
const carouselPause = document.querySelector('.carousel-pause');
let activeSlide = 0;
featuredProducts.forEach(({ collection, product }, index) => {
	const [name, variant, price, image, displayPrice] = product;
	const slide = document.createElement('article');
	slide.className = 'carousel-slide';
	slide.dataset.category = collection.id;
	slide.setAttribute('aria-hidden', index !== 0);
	slide.inert = index !== 0;
	slide.innerHTML = `<img src="${image}" alt="${collection.id === 'lipglosses' || collection.id === 'jewelry' || collection.id === 'mens-slides' || collection.id === 'vintage-scarf' ? name : image.endsWith('.svg') ? `Illustrative artwork for ${name}` : collection.id === 'perfumes' ? name : `Sample ${collection.title.toLowerCase()} photo illustrating ${name}`}"><div class="carousel-copy"><p class="eyebrow">${collection.title}</p><h2>${name}</h2><p>${variant}</p><strong>${displayPrice || formatNaira(price)}</strong><a class="carousel-link" href="#category-${collection.id}">Explore ${collection.title} <span>↗</span></a></div>`;
	carouselTrack.appendChild(slide);
});

const setActiveSlide = (index) => {
	activeSlide = (index + featuredProducts.length) % featuredProducts.length;
	carouselTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
	carouselTrack.querySelectorAll('.carousel-slide').forEach((slide, slideIndex) => {
		const isActive = slideIndex === activeSlide;
		slide.setAttribute('aria-hidden', !isActive);
		slide.inert = !isActive;
	});
	const [name] = featuredProducts[activeSlide].product;
	carouselStatus.textContent = `Slide ${activeSlide + 1} of ${featuredProducts.length}: ${name}`;
};

let autoplayTimer;
let slideshowPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const updateAutoplay = () => {
	window.clearInterval(autoplayTimer);
	carouselPause.textContent = slideshowPaused ? 'Play slideshow' : 'Pause slideshow';
	carouselPause.setAttribute('aria-pressed', slideshowPaused);
	if (!slideshowPaused && !document.hidden) {
		autoplayTimer = window.setInterval(() => setActiveSlide(activeSlide + 1), 5500);
	}
};

document.querySelector('.carousel-prev').addEventListener('click', () => {
	setActiveSlide(activeSlide - 1);
	updateAutoplay();
});
document.querySelector('.carousel-next').addEventListener('click', () => {
	setActiveSlide(activeSlide + 1);
	updateAutoplay();
});
carouselPause.addEventListener('click', () => {
	slideshowPaused = !slideshowPaused;
	updateAutoplay();
});
document.addEventListener('visibilitychange', updateAutoplay);
updateAutoplay();

const categoryFilters = [...document.querySelectorAll('.category-filter')];
const searchButton = document.querySelector('.search-button');
const searchForm = document.querySelector('.header-search');
const searchInput = document.querySelector('#catalog-search');
const catalogEmpty = document.querySelector('.catalog-empty');
let activeCategory = 'all';
const filterCatalog = () => {
	let visibleCount = 0;
	document.querySelectorAll('.catalog-group').forEach((group) => {
		const categoryMatches = activeCategory === 'all' || group.dataset.category === activeCategory;
		let groupCount = 0;
		group.querySelectorAll('.product-card').forEach((card) => {
			const matches = categoryMatches && card.dataset.search.includes(searchInput.value.trim().toLowerCase());
			card.hidden = !matches;
			if (matches) groupCount += 1;
		});
		group.hidden = groupCount === 0;
		visibleCount += groupCount;
	});
	catalogEmpty.hidden = visibleCount > 0;
};

categoryFilters.forEach((filter) => {
	filter.addEventListener('click', () => {
		activeCategory = filter.dataset.category;
		categoryFilters.forEach((item) => {
			const selected = item === filter;
			item.classList.toggle('active', selected);
			item.setAttribute('aria-pressed', selected);
		});
		filterCatalog();
	});
});
searchButton.addEventListener('click', () => {
	const isOpen = searchForm.hidden;
	searchForm.hidden = !isOpen;
	searchButton.setAttribute('aria-expanded', isOpen);
	if (isOpen) searchInput.focus();
	else {
		searchInput.value = '';
		filterCatalog();
	}
});
searchInput.addEventListener('input', filterCatalog);
searchInput.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') {
		searchInput.value = '';
		searchForm.hidden = true;
		searchButton.setAttribute('aria-expanded', 'false');
		filterCatalog();
		searchButton.focus();
	}
});

const renderBag = () => {
	const itemCount = bag.reduce((total, item) => total + item.quantity, 0);
	const subtotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);
	bagCount.textContent = itemCount;
	bagTotalLabel.textContent = bag.some((item) => item.priceType === 'range')
		? 'Subtotal (from prices)'
		: bag.some((item) => item.priceType === 'estimate') ? 'Estimated subtotal' : 'Subtotal';
	bagTotal.textContent = formatCurrency(subtotal);
	if (!bag.length) {
		bagItems.innerHTML = '<p class="bag-empty">Your cart is waiting for something beautiful.</p>';
		return;
	}
	bagItems.innerHTML = bag.map((item) => `<article class="bag-item"><img src="${item.image}" alt="${item.name}"><div class="bag-item-info"><h3>${item.name}</h3><p>${item.variant}</p><strong>${item.priceType === 'range' ? 'From ' : item.priceType === 'estimate' ? 'Est. ' : ''}${formatCurrency(item.price)}</strong><div class="quantity-controls"><button type="button" data-action="decrease" data-product="${item.name}" aria-label="Decrease ${item.name} quantity">−</button><span>${item.quantity}</span><button type="button" data-action="increase" data-product="${item.name}" aria-label="Increase ${item.name} quantity">+</button><button class="remove-item" type="button" data-action="remove" data-product="${item.name}">Remove</button></div></div></article>`).join('');
};

const toggleBag = (open) => {
	bagPanel.classList.toggle('open', open);
	bagOverlay.classList.toggle('open', open);
	bagPanel.setAttribute('aria-hidden', !open);
};

const showBagStep = (step) => {
	const isPayment = step === 'payment';
	paymentStep.hidden = !isPayment;
	proceedPayment.hidden = isPayment;
	stepIndicator.querySelector('[data-step-label="items"]').classList.toggle('active', !isPayment);
	stepIndicator.querySelector('[data-step-label="payment"]').classList.toggle('active', isPayment);
};

document.querySelectorAll('.add-button').forEach((button) => {
	button.addEventListener('click', () => {
		const card = button.closest('.product-card');
		const name = button.dataset.product;
		const existing = bag.find((item) => item.name === name);
		if (existing) {
			existing.quantity += 1;
		} else {
			bag.push({ name, variant: card.querySelector('.product-meta p').textContent, price: parsePrice(card.querySelector('.product-meta strong').textContent), priceType: card.dataset.priceType, image: card.querySelector('img').src, quantity: 1 });
		}
		saveBag();
		renderBag();
		toast.textContent = `${name} added to your cart`;
		toast.classList.add('show');
		window.setTimeout(() => toast.classList.remove('show'), 2400);
	});
});

bagItems.addEventListener('click', (event) => {
	const action = event.target.dataset.action;
	const name = event.target.dataset.product;
	if (!action || !name) return;
	const item = bag.find((product) => product.name === name);
	if (action === 'increase') item.quantity += 1;
	if (action === 'decrease') item.quantity -= 1;
	if (action === 'remove' || item.quantity < 1) bag = bag.filter((product) => product.name !== name);
	saveBag();
	renderBag();
});

bagButton.addEventListener('click', () => {
	renderBag();
	showBagStep('items');
	toggleBag(true);
});
bagClose.addEventListener('click', () => toggleBag(false));
bagOverlay.addEventListener('click', () => toggleBag(false));
proceedPayment.addEventListener('click', () => showBagStep('payment'));
backToItems.addEventListener('click', () => showBagStep('items'));
document.querySelectorAll('.currency-option').forEach((option) => {
	option.addEventListener('click', () => {
		selectedCurrency = option.dataset.currency;
		document.querySelectorAll('.currency-option').forEach((item) => {
			const active = item === option;
			item.classList.toggle('active', active);
			item.setAttribute('aria-pressed', active);
		});
		renderBag();
	});
});
document.querySelectorAll('.payment-method').forEach((method) => {
	method.addEventListener('click', () => {
		selectedPaymentMethod = method.dataset.method;
		document.querySelectorAll('.payment-method').forEach((item) => item.classList.toggle('active', item === method));
		const details = {
			card: '<form class="card-form" id="card-form"><label for="card-number">Card number</label><input id="card-number" inputmode="numeric" autocomplete="cc-number" maxlength="19" placeholder="1234 5678 9012 3456" required><div class="card-row"><div><label for="card-expiry">Expiry</label><input id="card-expiry" inputmode="numeric" autocomplete="cc-exp" maxlength="5" placeholder="MM/YY" required></div><div><label for="card-cvv">CVV</label><input id="card-cvv" inputmode="numeric" autocomplete="cc-csc" maxlength="4" placeholder="123" required></div></div><label for="card-otp">One-time password (OTP)</label><input id="card-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="Enter OTP" required><button class="button button-dark card-submit" type="submit">Verify card and OTP <span>↗</span></button><small class="card-message" id="card-message"></small></form>',
			transfer: '<p>Transfer your total to:</p><strong>United Bank for Africa</strong><span>Account name: Aminat Oyinkansola Oyeyemi</span><span>Account number: 2347162243</span><button class="button button-dark payment-confirm" type="button">I have made the transfer <span>↗</span></button>',
			palmpay: '<p>Pay via PalmPay:</p><strong>PalmPay</strong><span>Phone number: 8134013985</span><button class="button button-dark payment-confirm" type="button">I have paid via PalmPay <span>↗</span></button>'
		};
		paymentDetails.innerHTML = details[method.dataset.method];
		bindCardForm();
		bindPaymentConfirmation();
	});
});
const bindCardForm = () => {
	const form = document.querySelector('#card-form');
	if (!form) return;
	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const message = document.querySelector('#card-message');
		message.textContent = 'Card and OTP received for verification. No payment was processed on this demo site.';
		form.reset();
	});
};
bindCardForm();
const bindPaymentConfirmation = () => {
	const confirmation = document.querySelector('.payment-confirm');
	if (!confirmation) return;
	confirmation.addEventListener('click', () => {
		paymentDetails.innerHTML += `<small class="payment-success">${selectedPaymentMethod === 'transfer' ? 'Transfer noted. We will confirm your payment before dispatch.' : 'PalmPay payment noted. We will confirm your payment before dispatch.'}</small>`;
		confirmation.disabled = true;
		confirmation.textContent = 'Payment noted';
	});
};
renderBag();

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
	const isOpen = nav.classList.toggle('open');
	menuButton.setAttribute('aria-expanded', isOpen);
});

document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
	event.preventDefault();
	const message = document.querySelector('#form-message');
	message.textContent = 'You are on the list. Welcome to Mina.';
	event.currentTarget.reset();
});
