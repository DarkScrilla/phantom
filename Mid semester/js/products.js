// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
{ id: 1,  name: "Electric Iron", image:"images/pic22.jpeg" ,      
category: "Living",  price: 170.00, hue: 24,  featured: true,  description: "Fast, effortless ironing for smooth, wrinkle-free clothes." },
{ id: 2,  name: "Microwave Oven", image: "images/pic21.jpeg",  category: "Kitchen",  price: 250,  
hue: 140, featured: false, description: "Heats and cook foood quickly and conveniently, perfect for everyday kitchen use." },
{ id: 3,  name: "Refrigerator", image: "images/pic20.jpeg", category: "Kitchen",  price: 450.00,  
hue: 32,  featured: true,  description: "Keeps your food fresh and drinks perfectly chilled." },
{ id: 4,  name: "Blender", image: "images/pic17.jpeg", category: "Kitchen",  price: 200, hue: 210, featured: false, description: "Blends fruits, vegetables and ingredients with ease" },

{ id: 5,  name: "Washing Machine", image: "images/pic18.jpeg",  category: "Bath",   price: 1000,  
hue: 10,  featured: true,  description: "Make laundry easier with efficient automatic washing." },

{ id: 6,  name: "Air Conditioner", image: "images/pic10.jpeg",  category: "Living && Kitchen",   price: 1500, 
hue: 45,  featured: false, description: "Enjoy cool refreshing comfort in every room." },

{ id: 7,  name: "Rice Cooker", image: "images/pic13.jpeg",
category: "Kitchen",   price: 700,  
hue: 38,  featured: false, description: "Prepare perfectly cooked rice with minimal effort." },

{ id: 8,  name: "Standing Fan", image: "images/pic11.jpeg",      
category: "Living && Kitchen",   price: 270,  
hue: 330, featured: true,  description: "Stay cool with powerful and refreshing airflow." },

{ id: 9,  name: "Electric Kettle", image: "images/pic19.jpeg",
category: "Bath",     
price: 280,  
hue: 190, featured: false, description: "Boil water quickly for breakfast tea, coffee and more." },

{ id: 10, name: "Toaster", image: "images/pic12.jpeg",    
category: "Kitchen",     
price: 400,  
hue: 260, featured: false, description: "Enjoy crispy, golden toast every morning before work." },

{ id: 11, name: "Electric Oven ", image: "images/pic14.jpeg",     
category: "Kitchen",     
price: 8550,  
hue: 90,  featured: false, description: "Bake, roast and grill your favorite meal." },

{ id: 12, name: "Air Fryer", image: "images/pic16.jpeg",   category: "Kitchen",   price: 350,  
hue: 16,  featured: false, description: "Prepare delicious meals with little to no added oil." },

{ id: 13, name: "Brass Watering Can",  image: "images/pic9.jpeg", category: "Living && Kitchen",   price: 650,  
hue: 50,  featured: true,  description: "Long spout for precise indoor watering." },

{ id: 14, name: "Coffee Maker", image: "images/pic1.jpeg",        
category: "Living && Kitchen",   price: 300,  
hue: 110, featured: false, description: "Brew fresh, delicious coffee whenever you want." 
},
{ id: 15, name: "Vacuum Cleaner", image: "images/pic7.jpeg",        
category: "Living",   price: 600,  
hue: 110, featured: false, description: "Keep home clean with powerful suction." 
},

{ id: 16, name: "Water Dispenser", image: "images/pic8.jpeg",       
category: "Living",   price: 550,  
hue: 110, featured: false, description: "Enjoy convinient access to hot water and cold water." 
},

{ id: 17, name: "Food Procressor", image: "images/pic6.jpeg",        
category: "Kitchen",   price: 750,  
hue: 110, featured: false, description: "Chop, Slice and prepare ingredients with ease." 
},

{ id: 18, name: "Deep Freezer",  image: "images/pic4.jpeg",      
category: "Kitchen",   price: 9000,  
hue: 110, featured: false, description: "Stores Frozen food and presever freshness." 
},

{ id: 19, name: "Electric Pressure Cooker", image: "images/pic3.jpeg",       
category: "Kitchen",   price: 1500,  
hue: 110, featured: false, description: "Cook tasty meals faster and more conveniently." 
},

{ id: 20, name: "Sandwich Maker", image: "images/pic5.jpeg",        
category: "Kitchen",   price: 350,  
hue: 110, featured: false, description: "Makes delicious toasted sandwich in minutes." 
},

];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
  return "$" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria
hidden="true">${p.name.charAt(0)}</div>`;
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
          <button class="btn btn-small" data-add="${p.id}">Add to 
cart</button>
        </div>
      </div>
    </article>`;
}