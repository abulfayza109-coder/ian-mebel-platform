const SUPABASE_URL = "https://dyguxklmbqtfqgfahijj.supabase.co";

const SUPABASE_KEY = "sb_publishable_QOF6HXn0EvFwUwsAwqFQAw_aRWFTz1J";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
const products = [
  {
    id: 1,
    name: "Luxury Sofa",
    category: "Divan",
    price: 8500000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900"
  },
  {
    id: 2,
    name: "Modern Armchair",
    category: "Kreslo",
    price: 4200000,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900"
  },
  {
    id: 3,
    name: "Premium Dining Table",
    category: "Stol",
    price: 6500000,
    image: "https://images.unsplash.com/photo-161 tables dining table?w=900"
  },
  {
    id: 4,
    name: "Modern Bed",
    category: "Krovat",
    price: 9200000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900"
  },
  {
    id: 5,
    name: "Luxury Chair",
    category: "Stul",
    price: 1800000,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=900"
  },
  {
    id: 6,
    name: "Modern Interior",
    category: "Mebel",
    price: 12000000,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  }
];

const productContainer = document.getElementById("products");

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

function renderProducts() {
  if (!productContainer) return;

  productContainer.innerHTML = products.map(product => 
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <p><strong>${formatPrice(product.price)}</strong></p>
        <button class="primary-btn" onclick="addToCart(${product.id})">
          Buyurtma berish
        </button>
      </div>
    </article>
  ).join("");
}

let cart = [];

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  cart.push(product);
  async function testSupabaseConnection() {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .limit(5);

  if (error) {
    console.error("Supabase xatosi:", error.message);
  } else {
    console.log("Supabase ulandi!", data);
  }
}

testSupabaseConnection();

  alert(product.name + " savatga qo‘shildi!");
}

renderProducts();
