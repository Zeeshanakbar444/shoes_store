// Product Data
const products = [
    {
        id: 1,
        name: 'Premium Loafers',
        category: 'Casual Wear',
        price: '$89.99',
        rating: '★★★★★',
        ratingCount: '(124)',
        image: 'pexels-pixabay-267320.jpg',
        description: 'Step into effortless sophistication with our Premium Loafers. Crafted from genuine leather with a distinctive crocodile texture, these shoes blend classic style with modern comfort. Perfect for both casual and semi-formal occasions.',
        features: [
            'Genuine leather upper with crocodile embossed texture',
            'Cushioned insole for all-day comfort',
            'Durable rubber outsole with excellent grip',
            'Elegant metal hardware accent',
            'Available in multiple colors',
            'Easy slip-on design'
        ],
        colors: ['#2C5F8D', '#7C7C7C', '#D9534F']
    },
    {
        id: 2,
        name: 'Urban Slip-Ons',
        category: 'Street Style',
        price: '$79.99',
        rating: '★★★★☆',
        ratingCount: '(89)',
        image: 'pexels-ahmed-anwar-196995-1122605.jpg',
        description: 'Embrace contemporary urban fashion with these sleek slip-on shoes. Featuring a textured leather exterior and tassel detailing, they offer a perfect balance of casual comfort and street-smart style.',
        features: [
            'Premium textured leather construction',
            'Decorative tassel accent',
            'White contrast sole for modern appeal',
            'Breathable inner lining',
            'Lightweight design',
            'Perfect for everyday wear'
        ],
        colors: ['#000000', '#4A4A4A', '#1C3D5A']
    },
    {
        id: 3,
        name: 'Executive Derby',
        category: 'Formal Wear',
        price: '$129.99',
        rating: '★★★★★',
        ratingCount: '(201)',
        image: 'pexels-goumbik-292999.jpg',
        description: 'Make a lasting impression with our Executive Derby shoes. These classic dress shoes feature a refined design with subtle texturing, making them the perfect choice for business meetings, formal events, and professional settings.',
        features: [
            'Premium leather with subtle texture',
            'Traditional lace-up design',
            'Polished finish for formal occasions',
            'Comfortable padded collar',
            'Leather-lined interior',
            'Non-slip dress sole'
        ],
        colors: ['#2C2416', '#000000']
    },
    {
        id: 4,
        name: 'Canvas Classics',
        category: 'Everyday Comfort',
        price: '$59.99',
        rating: '★★★★☆',
        ratingCount: '(156)',
        image: 'pexels-webdonut-19090.jpg',
        description: 'Timeless style meets everyday comfort in our Canvas Classics. These versatile sneakers feature a durable canvas upper and clean design that pairs perfectly with any casual outfit.',
        features: [
            'Breathable canvas upper',
            'Classic lace-up closure',
            'Cushioned footbed',
            'Flexible rubber sole',
            'Lightweight construction',
            'Easy to clean and maintain'
        ],
        colors: ['#1C3D5A', '#2C2C2C', '#FFFFFF']
    },
    {
        id: 5,
        name: 'Coastal Cruisers',
        category: 'Lifestyle',
        price: '$94.99',
        rating: '★★★★★',
        ratingCount: '(178)',
        image: 'pexels-alokkd1-31844640.jpg',
        description: 'Sail through your day in style with our Coastal Cruisers. These boat-style shoes combine premium leather craftsmanship with nautical-inspired details, perfect for both waterside adventures and urban exploration.',
        features: [
            'Premium leather construction',
            'Traditional boat shoe lacing',
            'Non-marking rubber sole',
            'Water-resistant treatment',
            'Breathable design',
            'Classic moc-toe styling'
        ],
        colors: ['#4A2318', '#1C1C1C', '#8B4513']
    },
    {
        id: 6,
        name: 'Oxford Elite',
        category: 'Business Class',
        price: '$149.99',
        rating: '★★★★★',
        ratingCount: '(143)',
        image: 'pexels-tahir-34279969.jpg',
        description: 'Elevate your professional wardrobe with Oxford Elite. These premium dress shoes feature impeccable craftsmanship, polished leather, and refined detailing that command respect in any boardroom or formal setting.',
        features: [
            'Full-grain leather upper',
            'Cap-toe design with broguing',
            'Goodyear welt construction',
            'Leather sole with rubber heel',
            'Hand-finished details',
            'Premium comfort insole'
        ],
        colors: ['#000000', '#2C2416', '#4A4A4A']
    },
    {
        id: 7,
        name: 'Performance Pro',
        category: 'Athletic',
        price: '$109.99',
        rating: '★★★★★',
        ratingCount: '(267)',
        image: 'pexels-zeleboba-26893166.jpg',
        description: 'Push your limits with Performance Pro athletic shoes. Engineered with advanced mesh technology and responsive cushioning, these shoes deliver the support and comfort you need for peak performance.',
        features: [
            'Breathable mesh upper',
            'Responsive cushioning system',
            'Lightweight EVA midsole',
            'High-traction outsole',
            'Secure lace-up closure',
            'Reflective details for visibility'
        ],
        colors: ['#000000', '#FFFFFF', '#4A4A4A']
    },
    {
        id: 8,
        name: 'Legacy High-Tops',
        category: 'Streetwear',
        price: '$159.99',
        rating: '★★★★★',
        ratingCount: '(312)',
        image: 'pexels-perfect-lens-11209837.jpg',
        description: 'Make a bold statement with Legacy High-Tops. These iconic sneakers feature premium leather construction, eye-catching color blocking, and the legendary design that has defined street culture for generations.',
        features: [
            'Premium leather and patent leather',
            'Iconic high-top silhouette',
            'Air-cushioned sole',
            'Padded ankle collar',
            'Perforated toe box for breathability',
            'Signature logo detailing'
        ],
        colors: ['#D9534F', '#000000', '#FFFFFF']
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const productCards = document.querySelectorAll('.product-card');
const modal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');
const sliderContainer = document.querySelector('.slider-container');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Product Slider
let currentSlide = 0;
const slideWidth = 320; // card width + gap

function updateSlider() {
    const maxSlide = productCards.length - Math.floor(window.innerWidth / slideWidth);
    currentSlide = Math.max(0, Math.min(currentSlide, maxSlide));
    sliderContainer.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
}

prevBtn.addEventListener('click', () => {
    currentSlide = Math.max(0, currentSlide - 1);
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentSlide++;
    updateSlider();
});

// Responsive slider update
window.addEventListener('resize', updateSlider);

// Product Modal
productCards.forEach(card => {
    card.addEventListener('click', () => {
        const productId = parseInt(card.getAttribute('data-product'));
        const product = products.find(p => p.id === productId);
        
        if (product) {
            openModal(product);
        }
    });
});

function openModal(product) {
    // Populate modal with product data
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductRating').innerHTML = `${product.rating} <span style="color: #999;">${product.ratingCount}</span>`;
    document.getElementById('modalProductPrice').textContent = product.price;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    // Populate features
    const featuresList = document.getElementById('modalProductFeatures');
    featuresList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Populate colors
    const colorsContainer = document.getElementById('modalProductColors');
    colorsContainer.innerHTML = '';
    product.colors.forEach((color, index) => {
        const colorDiv = document.createElement('div');
        colorDiv.className = 'color-option';
        colorDiv.style.backgroundColor = color;
        if (index === 0) colorDiv.classList.add('active');
        colorDiv.addEventListener('click', () => {
            document.querySelectorAll('.color-option').forEach(c => c.classList.remove('active'));
            colorDiv.classList.add('active');
        });
        colorsContainer.appendChild(colorDiv);
    });
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Size selector functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('size-btn')) {
        document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
    }
});

// Add to Cart functionality
document.querySelector('.add-to-cart').addEventListener('click', () => {
    alert('Product added to cart! (This is a demo)');
});

// Buy Now functionality
document.querySelector('.buy-now').addEventListener('click', () => {
    alert('Proceeding to checkout! (This is a demo)');
});

// Contact Form
document.querySelector('.contact-form form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon. (This is a demo)');
    e.target.reset();
});

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// 3D Tilt Effect on Product Cards
productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.floating-shoe');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Console message
console.log('%c Welcome to Zee Store! ', 'background: #FF6B35; color: white; font-size: 20px; padding: 10px;');
console.log('%c Premium Footwear Collection ', 'background: #004E89; color: white; font-size: 14px; padding: 5px;');
