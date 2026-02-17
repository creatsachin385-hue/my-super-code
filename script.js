console.log("Flipkart clone initialized!");

// Initialize Cart Count
let cartCount = 0;

// --- Mock Data ---
const products = [
    {
        id: 1,
        title: "Apple iPhone 14 (Blue, 128 GB)",
        price: 57999,
        originalPrice: 69900,
        discount: 17,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/3/5/l/-original-imaghx9qmgqsk9s4.jpeg?q=70",
        rating: 4.6
    },
    {
        id: 2,
        title: "SAMSUNG Galaxy F13 (Waterfall Blue, 64 GB)",
        price: 9699,
        originalPrice: 14999,
        discount: 35,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/0/8/4/-original-imagfhu75eupxyft.jpeg?q=70",
        rating: 4.3
    },
    {
        id: 3,
        title: "Google Pixel 7a (Sea, 128 GB)",
        price: 39999,
        originalPrice: 43999,
        discount: 9,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/n/i/d/-original-imagpgx4erjqnpzx.jpeg?q=70",
        rating: 4.4
    },
    {
        id: 4,
        title: "realme 11 Pro 5G (Sunrise Beige, 256 GB)",
        price: 27999,
        originalPrice: 30999,
        discount: 9,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/l/x/c/-original-imagqadpnygfnn2v.jpeg?q=70",
        rating: 4.3
    },
    {
        id: 5,
        title: "POCO C51 (Royal Blue, 64 GB)",
        price: 6499,
        originalPrice: 9999,
        discount: 35,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/6/v/0/c51-mzpb0dxkin-poco-original-imagzdpycgrcdc8z.jpeg?q=70",
        rating: 4.0
    },
    {
        id: 6,
        title: "Infinix SMART 7 (Azure Blue, 64 GB)",
        price: 7299,
        originalPrice: 10999,
        discount: 33,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/u/c/u/-original-imagngh36pzg3wu9.jpeg?q=70",
        rating: 4.2
    },
    {
        id: 7,
        title: "REDMI 12 (Moonstone Silver, 128 GB)",
        price: 9999,
        originalPrice: 14999,
        discount: 33,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/e/a/g/-original-imags37h4prxjazz.jpeg?q=70",
        rating: 4.1
    },
    {
        id: 8,
        title: "Motorola G32 (Mineral Gray, 128 GB)",
        price: 10999,
        originalPrice: 18999,
        discount: 42,
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/m/j/j/-original-imagnvvwvvidhfrz.jpeg?q=70",
        rating: 4.1
    }
];

// --- Search Logic ---
function handleSearch(event) {
    event.preventDefault();
    const query = event.target.q.value.toLowerCase();
    console.log("Searching for:", query);
    renderProducts(query);
}

// Add input listener for real-time search or clearing
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            if (e.target.value === "") {
                renderProducts("");
            }
        });
    }

    // Load cart from local storage
    const savedCart = localStorage.getItem("cartCount");
    if (savedCart) {
        cartCount = parseInt(savedCart, 10);
        updateCartCount(cartCount);
    }
});

// --- Cart Logic ---
function updateCartCount(count) {
    const cartCountElement = document.getElementById("cart-count");
    cartCount = count;
    localStorage.setItem("cartCount", cartCount); // Save to local storage
    if (count > 0) {
        cartCountElement.innerText = count;
        cartCountElement.style.display = "inline-block";
    } else {
        cartCountElement.style.display = "none";
    }
}

function addToCart(productId) {
    cartCount++;
    updateCartCount(cartCount);
    alert("Item added to cart!");
}


// --- Slider Logic ---
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const sliderWrapper = document.getElementById("slider-wrapper");

function moveSlide(direction) {
    currentSlide += direction;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    updateSlider();
}

function updateSlider() {
    const offset = -currentSlide * 100;
    if(sliderWrapper) {
        sliderWrapper.style.transform = `translateX(${offset}%)`;
    }
}

// Auto Slide
setInterval(() => {
    moveSlide(1);
}, 3000);

// --- Product Rendering ---
function renderProducts(filter = "") {
    const productSection = document.getElementById("product-section");
    if (!productSection) return;

    productSection.innerHTML = ""; // Clear existing

    // Create Title
    const title = document.createElement("h2");
    title.className = "products-title";
    title.innerText = filter ? `Search Results for "${filter}"` : "Best of Electronics";
    productSection.appendChild(title);

    // Create Grid Container
    const grid = document.createElement("div");
    grid.className = "product-grid";

    // Filter Products
    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(filter)
    );

    if (filteredProducts.length === 0) {
        const noResult = document.createElement("p");
        noResult.innerText = "No products found.";
        grid.appendChild(noResult);
    } else {
        filteredProducts.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-details">
                    <div class="rating-badge">
                        ${product.rating} <i class="fa-solid fa-star"></i>
                    </div>
                    <div class="product-title" title="${product.title}">${product.title}</div>
                    <div class="price-container">
                        <span class="current-price">₹${product.price.toLocaleString("en-IN")}</span>
                        <span class="original-price">₹${product.originalPrice.toLocaleString("en-IN")}</span>
                        <span class="discount">${product.discount}% off</span>
                    </div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            `;
            grid.appendChild(card);
        });
    }

    productSection.appendChild(grid);
}

// Initial Render
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
});
