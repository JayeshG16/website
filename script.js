// Event Data
const events = [
  {
    id: 1,
    name: "Neon Lights Festival",
    date: "March 15, 2026 • 6:00 PM",
    venue: "City Stadium",
    price: 1299,
    category: "Festival",
    image: "https://loremflickr.com/600/400/music_festival"
  },
  {
    id: 2,
    name: "Symphony of Dreams",
    date: "March 20, 2026 • 7:30 PM",
    venue: "Royal Opera House",
    price: 899,
    category: "Theatre",
    image: "https://loremflickr.com/600/400/theatre_stage"
  },
  {
    id: 3,
    name: "Laugh Factory Live",
    date: "March 22, 2026 • 8:00 PM",
    venue: "Comedy Club Central",
    price: 499,
    category: "Comedy",
    image: "https://loremflickr.com/600/400/standup_comedy"
  },
  {
    id: 4,
    name: "Midnight Beats DJ Night",
    date: "March 25, 2026 • 10:00 PM",
    venue: "Club Vortex",
    price: 599,
    category: "DJ",
    image: "https://loremflickr.com/600/400/dj_club"
  },
  {
    id: 5,
    name: "Rock Legends Tour",
    date: "April 02, 2026 • 7:00 PM",
    venue: "Grand Arena",
    price: 15000,
    category: "Music",
    image: "https://loremflickr.com/600/400/rock_concert"
  },
  {
    id: 6,
    name: "Jazz & Blues Evening",
    date: "April 05, 2026 • 6:30 PM",
    venue: "Blue Note Jazz Bar",
    price: 499,
    category: "Music",
    image: "https://loremflickr.com/600/400/jazz_band"
  }
];

// State
let cart = [];
let filteredEvents = [...events];

// DOM Elements
const eventsGrid = document.getElementById('eventsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryPills = document.querySelectorAll('.category-pill');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');

// Initialize
function init() {
  renderEvents(events);
  setupEventListeners();
}

// Render Events
function renderEvents(data) {
  eventsGrid.innerHTML = '';
  if (data.length === 0) {
    eventsGrid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted);">No events found.</p>';
    return;
  }

  data.forEach(event => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
            <img src="${event.image}" alt="${event.name}" class="event-image">
            <div class="event-details">
                <span class="event-date">${event.date}</span>
                <h3 class="event-title">${event.name}</h3>
                <p class="event-venue"><i class="fas fa-map-marker-alt"></i> ${event.venue}</p>
                <div class="card-footer">
                    <span class="event-price">₹${event.price}</span>
                    <button class="book-btn" onclick="addToCart(${event.id})">Book Now</button>
                </div>
            </div>
        `;
    eventsGrid.appendChild(card);
  });
}

// Add to Cart
window.addToCart = function (id) {
  const event = events.find(e => e.id === id);
  cart.push(event);
  updateCartUI();

  // Animation feedback
  const btn = document.querySelector(`button[onclick="addToCart(${id})"]`);
  const originalText = btn.innerText;
  btn.innerText = "Added!";
  btn.style.background = "var(--secondary-color)";
  btn.style.borderColor = "var(--secondary-color)";

  setTimeout(() => {
    btn.innerText = originalText;
    btn.style.background = "transparent";
    btn.style.borderColor = "var(--primary-color)";
  }, 1000);
};

// Remove from Cart
window.removeFromCart = function (index) {
  cart.splice(index, 1);
  updateCartUI();
};

// Update Cart UI
function updateCartUI() {
  cartCountElement.innerText = cart.length;
  cartItemsContainer.innerHTML = '';

  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const itemElement = document.createElement('div');
      itemElement.className = 'cart-item';
      itemElement.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${index})"></i>
            `;
      cartItemsContainer.appendChild(itemElement);
    });
  }

  cartTotalElement.innerText = total;
}

// Event Listeners
function setupEventListeners() {
  // Search
  searchBtn.addEventListener('click', filterEvents);
  searchInput.addEventListener('input', (e) => {
    if (e.target.value === '') filterEvents();
  });

  // Categories
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Remove active class from all
      categoryPills.forEach(p => p.classList.remove('active'));
      // Add to clicked
      pill.classList.add('active');

      filterEvents();
    });
  });

  // Cart Modal
  cartBtn.addEventListener('click', () => {
    cartModal.classList.add('open');
  });

  closeCart.addEventListener('click', () => {
    cartModal.classList.remove('open');
  });

  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove('open');
    }
  });

  // Checkout Logic
  checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
      showBillingModal();
    } else {
      alert('Your cart is empty!');
    }
  });
}

function showBillingModal() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = total * 0.10; // 10% tax
  const grandTotal = total + tax;

  // Create billing modal dynamically
  const billingModal = document.createElement('div');
  billingModal.className = 'modal-overlay';
  billingModal.innerHTML = `
        <div class="billing-content">
            <span class="close-billing">&times;</span>
            <h2>Checkout & Billing</h2>
            <div class="billing-summary">
                <div class="summary-row"><span>Subtotal:</span> <span>₹${total.toFixed(2)}</span></div>
                <div class="summary-row"><span>Tax (10%):</span> <span>₹${tax.toFixed(2)}</span></div>
                <div class="summary-row total"><span>Grand Total:</span> <span>₹${grandTotal.toFixed(2)}</span></div>
            </div>
            
            <form id="paymentForm" class="payment-form">
                <h3>Payment Details</h3>
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9101 1121" maxlength="19" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Expiry</label>
                        <input type="text" placeholder="MM/YY" maxlength="5" required>
                    </div>
                    <div class="form-group">
                        <label>CVV</label>
                        <input type="text" placeholder="123" maxlength="3" required>
                    </div>
                </div>
                <button type="submit" class="pay-btn">Pay ₹${grandTotal.toFixed(2)}</button>
            </form>
        </div>
    `;

  document.body.appendChild(billingModal);

  // Close logic
  billingModal.querySelector('.close-billing').onclick = () => billingModal.remove();

  // Fake Payment
  billingModal.querySelector('#paymentForm').onsubmit = (e) => {
    e.preventDefault();
    const btn = billingModal.querySelector('.pay-btn');
    btn.innerText = 'Processing...';
    btn.disabled = true;

    setTimeout(() => {
      alert(`Payment Successful! Ticket sent to your email. ID: #${Math.floor(Math.random() * 10000)}`);
      cart = [];
      updateCartUI();
      cartModal.classList.remove('open');
      billingModal.remove();
    }, 2000);
  };
}

// Filter Logic
function filterEvents() {
  const searchTerm = searchInput.value.toLowerCase();
  const activeCategory = document.querySelector('.category-pill.active').dataset.category;

  const filtered = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm) ||
      event.venue.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategory === 'all' || event.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  renderEvents(filtered);
}

// Start
init();
