// Global Variables
let cart = [];
let totalPrice = 0;

// Menu Data
const menuData = {
    'pizza-italiana': {
        name: 'بيتزا إيطالية',
        items: [
            { id: 1, name: 'بيتزا مارجريتا', description: 'جبن موتزاريلا، صلصة طماطم، ريحان', price: 45 },
            { id: 2, name: 'بيتزا بيبروني', description: 'ببروني، جبن موتزاريلا، صلصة طماطم', price: 52 },
            { id: 3, name: 'بيتزا النقانق الإيطالية', description: 'نقانق إيطالية، فلفل، جبن، صلصة', price: 58 },
            { id: 4, name: 'بيتزا الخضار', description: 'خضار مشكلة، جبن موتزاريلا، زيتون', price: 48 },
            { id: 5, name: 'بيتزا اللحم المشوي', description: 'لحم مشوي، بصل، جبن، صلصة باربكيو', price: 65 }
        ]
    },
    'burger-house': {
        name: 'برجر هاوس',
        items: [
            { id: 6, name: 'برجر كلاسيك', description: 'لحم بقري، خس، طماطم، بصل، مخلل', price: 35 },
            { id: 7, name: 'تشيز برجر', description: 'لحم بقري، جبن شيدر، خس، طماطم', price: 40 },
            { id: 8, name: 'برجر الدجاج المقرمش', description: 'دجاج مقرمش، مايونيز، خس، طماطم', price: 38 },
            { id: 9, name: 'برجر الفطر', description: 'لحم بقري، فطر مشوي، جبن سويسري', price: 45 },
            { id: 10, name: 'برجر البيكون', description: 'لحم بقري، بيكون، جبن، صلصة خاصة', price: 50 }
        ]
    },
    'arabic-heritage': {
        name: 'مطعم التراث',
        items: [
            { id: 11, name: 'كبسة لحم', description: 'أرز بسمتي، لحم غنم، خضار، توابل', price: 55 },
            { id: 12, name: 'كبسة دجاج', description: 'أرز بسمتي، دجاج مشوي، خضار', price: 48 },
            { id: 13, name: 'مندي لحم', description: 'أرز مندي، لحم مشوي بالفحم', price: 60 },
            { id: 14, name: 'مجبوس روبيان', description: 'أرز مجبوس، روبيان طازج، توابل', price: 65 },
            { id: 15, name: 'ملوخية باللحم', description: 'ملوخية طازجة، لحم غنم، أرز أبيض', price: 45 }
        ]
    },
    'dessert-sham': {
        name: 'حلويات الشام',
        items: [
            { id: 16, name: 'بقلاوة', description: 'عجينة رقيقة، مكسرات، شراب السكر', price: 25 },
            { id: 17, name: 'كنافة نابلسية', description: 'كنافة ناعمة، جبن عكاوي، شراب', price: 30 },
            { id: 18, name: 'معمول بالتمر', description: 'سميد، تمر عجوة، سكر بودرة', price: 20 },
            { id: 19, name: 'قطايف بالقشطة', description: 'قطايف، قشطة طازجة، مكسرات', price: 28 },
            { id: 20, name: 'هريسة حلبية', description: 'سميد، شراب السكر، جوز هند', price: 22 }
        ]
    },
    'pizza-napoli': {
        name: 'بيتزا نابولي',
        items: [
            { id: 21, name: 'بيتزا نابوليتانا', description: 'أنشوجة، زيتون، طماطم، جبن', price: 55 },
            { id: 22, name: 'بيتزا كواترو ستاجيوني', description: 'أربعة أنواع من الطبقات المتنوعة', price: 62 },
            { id: 23, name: 'بيتزا البروشوتو', description: 'لحم بروشوتو، جبن بارميزان', price: 68 },
            { id: 24, name: 'بيتزا الجبن الأبيض', description: 'جبن ريكوتا، موتزاريلا، أعشاب', price: 50 }
        ]
    },
    'max-burger': {
        name: 'ماكس برجر',
        items: [
            { id: 25, name: 'ماكس برجر الخاص', description: 'لحم مضاعف، جبن، صلصة خاصة', price: 55 },
            { id: 26, name: 'برجر الأفوكادو', description: 'لحم بقري، أفوكادو، جبن، خضار', price: 48 },
            { id: 27, name: 'برجر السبايسي', description: 'لحم حار، جبن، صلصة حارة', price: 45 },
            { id: 28, name: 'برجر البيض المقلي', description: 'لحم بقري، بيض مقلي، بيكون', price: 52 }
        ]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize App
function initializeApp() {
    // Smooth scroll for navigation
    initSmoothScroll();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize filter functionality
    initFilters();
    
    // Initialize cart functionality
    initCart();
    
    // Initialize modals
    initModals();
    
    // Initialize animations
    initAnimations();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Load cart from localStorage
    loadCartFromStorage();
    
    console.log('App initialized successfully');
}

// Smooth Scroll Navigation
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Remove active class from all links
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            restaurantCards.forEach(card => {
                const restaurantName = card.querySelector('h3').textContent.toLowerCase();
                const restaurantDescription = card.querySelector('p').textContent.toLowerCase();
                
                if (restaurantName.includes(searchTerm) || restaurantDescription.includes(searchTerm)) {
                    card.style.display = 'block';
                    animateCard(card, 'fadeIn');
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Show "no results" message if needed
            const visibleCards = Array.from(restaurantCards).filter(card => card.style.display !== 'none');
            if (visibleCards.length === 0 && searchTerm !== '') {
                showMessage('لم يتم العثور على مطاعم مطابقة للبحث', 'info');
            }
        });
    }
}

// Filter Functionality
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter cards
            restaurantCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('visible');
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('visible');
                }
            });
            
            // Add staggered animation
            setTimeout(() => {
                const visibleCards = document.querySelectorAll('.restaurant-card.visible');
                visibleCards.forEach((card, index) => {
                    setTimeout(() => {
                        animateCard(card, 'slideInUp');
                    }, index * 100);
                });
            }, 300);
        });
    });
}

// Cart Functionality
function initCart() {
    const cartIcon = document.getElementById('cartIcon');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', openCartModal);
    }
    
    updateCartDisplay();
}

// Add to Cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    saveCartToStorage();
    showMessage(`تم إضافة ${item.name} إلى السلة`, 'success');
    
    // Add animation to cart icon
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

// Remove from Cart
function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex > -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        updateCartDisplay();
        saveCartToStorage();
        showMessage(`تم حذف ${itemName} من السلة`, 'info');
    }
}

// Update Item Quantity
function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
            saveCartToStorage();
        }
    }
}

// Update Cart Display
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartItems = document.getElementById('cartItems');
    
    // Calculate totals
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Update cart count
    if (cartCount) {
        cartCount.textContent = itemCount;
        cartCount.style.display = itemCount > 0 ? 'flex' : 'none';
    }
    
    // Update cart total
    if (cartTotal) {
        cartTotal.textContent = totalPrice;
    }
    
    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">السلة فارغة</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price} ريال</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="background: #e74c3c; margin-right: 10px;">×</button>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Show Menu Modal
function showMenu(restaurantId) {
    const restaurant = menuData[restaurantId];
    
    if (!restaurant) {
        showMessage('عذراً، القائمة غير متوفرة حالياً', 'error');
        return;
    }
    
    const modal = document.getElementById('menuModal');
    const restaurantName = document.getElementById('restaurantName');
    const menuItems = document.getElementById('menuItems');
    
    // Set restaurant name
    restaurantName.textContent = restaurant.name;
    
    // Generate menu items
    menuItems.innerHTML = restaurant.items.map(item => `
        <div class="menu-item">
            <div class="menu-item-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
                <span class="menu-item-price">${item.price} ريال</span>
                <button class="add-to-cart-btn" onclick="addToCart({id: ${item.id}, name: '${item.name}', price: ${item.price}})">
                    إضافة للسلة
                </button>
            </div>
        </div>
    `).join('');
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add animation
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
}

// Modal Functionality
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const cartModal = document.getElementById('cartModal');
    const menuModal = document.getElementById('menuModal');
    
    // Close buttons
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModals);
    });
    
    // Close cart specific buttons
    const closeCart2 = document.getElementById('closeCart2');
    if (closeCart2) {
        closeCart2.addEventListener('click', closeModals);
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
    
    // Click outside to close
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModals();
            }
        });
    });
    
    // Escape key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModals();
        }
    });
}

// Open Cart Modal
function openCartModal() {
    const cartModal = document.getElementById('cartModal');
    updateCartDisplay();
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Modals
function closeModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Handle Checkout
function handleCheckout() {
    if (cart.length === 0) {
        showMessage('السلة فارغة! يرجى إضافة عناصر أولاً', 'error');
        return;
    }
    
    // Simulate checkout process
    showMessage('جاري معالجة الطلب...', 'info');
    
    setTimeout(() => {
        showMessage(`تم تأكيد طلبك! المجموع: ${totalPrice} ريال`, 'success');
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        saveCartToStorage();
        closeModals();
        
        // Show order confirmation
        setTimeout(() => {
            showMessage('سيتم التوصيل في خلال 25-35 دقيقة', 'info');
        }, 2000);
    }, 1500);
}

// Animation Functions
function initAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.feature-card, .restaurant-card, .offer-card');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image img');
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// Animate Card
function animateCard(card, animationType) {
    card.classList.remove('fade-in', 'slide-in-left', 'slide-in-right', 'slideInUp');
    card.classList.add(animationType);
    
    setTimeout(() => {
        card.classList.add('visible');
    }, 100);
}

// Mobile Menu
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'rotate(0) translate(0, 0)';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'rotate(0) translate(0, 0)';
            }
        });
    }
}

// Show Message
function showMessage(text, type = 'info') {
    // Remove existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    document.body.appendChild(message);
    
    // Show message
    setTimeout(() => {
        message.classList.add('show');
    }, 100);
    
    // Hide message after 3 seconds
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 3000);
}

// Local Storage Functions
function saveCartToStorage() {
    try {
        localStorage.setItem('foodExpressCart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('foodExpressCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCartDisplay();
        }
    } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        cart = [];
    }
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: 'SAR'
    }).format(price);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Hero Button Actions
document.addEventListener('DOMContentLoaded', function() {
    // Order Now buttons
    const orderButtons = document.querySelectorAll('.btn-primary');
    orderButtons.forEach(button => {
        if (button.textContent.includes('اطلب الآن')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('restaurants').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });
    
    // Browse Restaurants button
    const browseButton = document.querySelector('.btn-secondary');
    if (browseButton && browseButton.textContent.includes('تصفح المطاعم')) {
        browseButton.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('restaurants').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(15px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Loading Animation for buttons
function addLoadingToButton(button, duration = 2000) {
    const originalText = button.textContent;
    button.innerHTML = '<span class="loading"></span> جاري التحميل...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, duration);
}

// Enhanced Search with Categories
function enhancedSearch(searchTerm) {
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    const menuItems = Object.values(menuData).flatMap(restaurant => restaurant.items);
    
    let foundResults = false;
    
    restaurantCards.forEach(card => {
        const restaurantName = card.querySelector('h3').textContent.toLowerCase();
        const restaurantDescription = card.querySelector('p').textContent.toLowerCase();
        const category = card.getAttribute('data-category');
        
        // Check if search matches restaurant or menu items
        const hasMenuMatch = menuItems.some(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm)
        );
        
        if (restaurantName.includes(searchTerm) || 
            restaurantDescription.includes(searchTerm) || 
            category.includes(searchTerm) ||
            hasMenuMatch) {
            card.style.display = 'block';
            foundResults = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    return foundResults;
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Esc to clear search
    if (e.key === 'Escape') {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput === document.activeElement) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    }
});

// Performance Optimization
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add to favorites (future feature)
function addToFavorites(restaurantId) {
    let favorites = JSON.parse(localStorage.getItem('foodExpressFavorites') || '[]');
    
    if (!favorites.includes(restaurantId)) {
        favorites.push(restaurantId);
        localStorage.setItem('foodExpressFavorites', JSON.stringify(favorites));
        showMessage('تم إضافة المطعم إلى المفضلة', 'success');
    } else {
        showMessage('المطعم موجود بالفعل في المفضلة', 'info');
    }
}

// Analytics and tracking (future feature)
function trackEvent(eventName, eventData) {
    console.log('Tracking event:', eventName, eventData);
    // Here you would send data to your analytics service
}

// Track user interactions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-menu-btn')) {
        trackEvent('view_menu', {
            restaurant: e.target.closest('.restaurant-card').querySelector('h3').textContent
        });
    }
    
    if (e.target.classList.contains('add-to-cart-btn')) {
        trackEvent('add_to_cart', {
            item: e.target.previousElementSibling?.textContent || 'unknown'
        });
    }
});

console.log('Food Express App loaded successfully! 🍕🚚');