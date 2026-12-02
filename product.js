// Product catalogue: 
const PRODUCTS = [
// ----- Body Care & Wellness -----
{ id: 1, name: "Body Spray", category: "Body Care & Wellness", price: 50, hue: 214, featured: true, image: "images/body-spray.jfif", description: "Smell clean and fabulous." },
{ id: 2, name: "Deodorant", category: "Body Care & Wellness", price: 35, hue: 214, featured: false, image: "images/deodorant.jfif", description: "Long lasting freshness." },
{ id: 3, name: "Antiseptic Soap", category: "Body Care & Wellness", price: 20, hue: 214, featured: false, image: "images/soap.jfif", description: "Gentle medicated soap bar." },
{ id: 4, name: "Toothpaste", category: "Body Care & Wellness", price: 20, hue: 214, featured: false, image: "images/colgate.jfif", description: "Fresh and protective, for the whole family." },
{ id: 5, name: "Collagen Supplements", category: "Body Care & Wellness", price: 40, hue: 214, featured: false, image: "images/collagen.jfif", description: "Look smart and young." },
{ id: 6, name: "Health Supplement", category: "Body Care & Wellness", price: 30, hue: 214, featured: false, image: "images/supplement.jfif", description: "Daily support for your general wellness." },

// ----- Medications -----
{ id: 7, name: "Vitamin C Tablets", category: "Medications", price: 25, hue: 174, featured: true, image: "images/vitamin-c.jfif", description: "Daily vitamin C, bottle of 30." },
{ id: 8, name: "Multivitamin Capsules", category: "Medications", price: 50, hue: 174, featured: false, image: "images/multivitamin.jfif", description: "Everyday vitamins and minerals." },
{ id: 9, name: "Zinc Tablets", category: "Medications", price: 15, hue: 174, featured: false, image: "images/zinc.jfif", description: "Supports your immune system." },
{ id: 10, name: "Paracetamol", category: "Medications", price: 5, hue: 174, featured: false, image: "images/para.jfif", description: "Relieves pain and reduces fever." },
{ id: 11, name: "Antiseptic Solution", category: "Medications", price: 20, hue: 174, featured: false, image: "images/antiseptic.jfif", description: "Cleans cuts and small wounds." },
{ id: 12, name: "Plasters", category: "Medications", price: 10, hue: 174, featured: false, image: "images/plasters.jfif", description: "Box of 40 plasters." },
{ id: 13, name: "Bandage Roll", category: "Medications", price: 10, hue: 174, featured: false, image: "images/bandage.jfif", description: "Soft bandage for wrapping injuries." },

// ----- Dermocosmetics & Skincare -----
{ id: 14, name: "Avène Skincare", category: "Dermocosmetics & Skincare", price: 50, hue: 270, featured: true, image: "images/Avene.jfif", description: "Soothing care for sensitive skin." },
{ id: 15, name: "Bioderma Skincare", category: "Dermocosmetics & Skincare", price: 60, hue: 270, featured: false, image: "images/bioderma.jfif", description: "Gentle, dermatologist-trusted skin care." },
{ id: 16, name: "Garnier Skincare", category: "Dermocosmetics & Skincare", price: 70, hue: 270, featured: false, image: "images/garnier.jfif", description: "Fresh, everyday care for glowing skin." },
{ id: 17, name: "La Roche-Posay Skincare", category: "Dermocosmetics & Skincare", price: 50, hue: 270, featured: false, image: "images/La-Roche.jfif", description: "Dermatologist-recommended skin protection." },
{ id: 18, name: "Neutrogena Skincare", category: "Dermocosmetics & Skincare", price: 60, hue: 270, featured: false, image: "images/neutrogena.jfif", description: "Clean, clear and healthy-looking skin." },
{ id: 19, name: "Sebamed Skincare", category: "Dermocosmetics & Skincare", price: 70, hue: 270, featured: false, image: "images/sebamed.jfif", description: "pH-balanced care for delicate skin." },
{ id: 20, name: "Uriage Skincare", category: "Dermocosmetics & Skincare", price: 60, hue: 270, featured: false, image: "images/uriage.jfif", description: "Hydrating care for dry, sensitive skin." },
{ id: 21, name: "Vichy Skincare", category: "Dermocosmetics & Skincare", price: 50, hue: 270, featured: false, image: "images/vichy.jfif", description: "Mineral-rich care for strong, healthy skin." },

// ----- Mother & Baby Care -----
{ id: 22, name: "Baby Diapers", category: "Mother & Baby Care", price: 40, hue: 140, featured: true, image: "images/diapers.jfif", description: "Soft diapers, medium pack." },
{ id: 23, name: "Baby Oil", category: "Mother & Baby Care", price: 30, hue: 140, featured: false, image: "images/baby-oil.jfif", description: "Gentle oil for baby's skin." },
{ id: 24, name: "Baby Wipes", category: "Mother & Baby Care", price: 50, hue: 140, featured: false, image: "images/baby-wipes (2).jfif", description: "Soft, gentle wipes." },
{ id: 25, name: "Baby Lotion", category: "Mother & Baby Care", price: 40, hue: 140, featured: false, image: "images/baby-lotion.jfif", description: "Keeps baby's skin soft and moisturised." },
{ id: 26, name: "Baby Wash", category: "Mother & Baby Care", price: 35, hue: 140, featured: false, image: "images/baby-wash.jfif", description: "Tear-free wash for bath time." },
{ id: 27, name: "Nappy Cream", category: "Mother & Baby Care", price: 40, hue: 140, featured: false, image: "images/nappy-cream.jfif", description: "Protects baby from nappy rash." },
{ id: 28, name: "Feeding Bottle", category: "Mother & Baby Care", price: 20, hue: 140, featured: false, image: "images/philip-bottle.jfif", description: "Easy-clean bottle for feeding time." },

// ----- Makeup & Beauty -----
{ id: 29, name: "Lipstick", category: "Makeup & Beauty", price: 20, hue: 330, featured: true, image: "images/lipstick.jfif", description: "Rich colour that lasts all day." },
{ id: 30, name: "Lip Gloss", category: "Makeup & Beauty", price: 30, hue: 330, featured: false, image: "images/lip-gloss.jfif", description: "Shiny, smooth and moisturising." },
{ id: 31, name: "Concealer", category: "Makeup & Beauty", price: 20, hue: 330, featured: false, image: "images/concealer.jfif", description: "Covers blemishes for a flawless finish." },
{ id: 32, name: "False Eyelashes", category: "Makeup & Beauty", price: 30, hue: 330, featured: false, image: "images/false-eyelashes.jfif", description: "Full, dramatic lashes for any look." },
{ id: 33, name: "Makeup Brush", category: "Makeup & Beauty", price: 40, hue: 330, featured: false, image: "images/brush.jfif", description: "Soft brush for smooth application." },
{ id: 34, name: "Makeup Sponge", category: "Makeup & Beauty", price: 30, hue: 330, featured: false, image: "images/sponge.jfif", description: "Blends foundation evenly." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
return "GH₵" + n.toFixed(2);
}
function productMedia(p) {
if (p.image) {
return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
return `
<article class="card">
<div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title">${p.name}</h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
<span class="price">${formatPrice(p.price)}</span>
<button class="btn btn-small" data-add="${p.id}">Add to cart</button>
</div>
</div>
</article>`;
}