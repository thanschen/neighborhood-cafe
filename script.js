// NEIGHBORHOOD CAFÉ V3.8 — browser-only JavaScript
// 1. DOM references: unique IDs and CSS query selectors.
const byId = (id) => document.getElementById(id);
const searchInput = byId('menu-search');
const menuItems = document.querySelectorAll('#menu-list .menu-item');
const categoryButtons = document.querySelectorAll('#menu-categories button');
const pickupLocation = byId('pickup-location');
const orderMessage = byId('order-message');
const categoryNames = {
    'filter-most-popular': 'Most popular', 'filter-all': 'All',
    'filter-coffee': 'Coffee', 'filter-tea': 'Tea & Matcha',
    'filter-bakery': 'Bakery', 'filter-meals': 'Meals'
};
let selectedCategory = 'All';
let orderCount = 0;
let orderTotal = 0; // Integer cents prevent rounding errors.
const order = {};
const ratings = [5, 5, 4]; // Original fictional reviews.
let selectedRating = 0;

// 2. Live search and category filtering (both conditions must match).
function searchMenu() {
    const searchQuery = searchInput.value.trim().toLowerCase();
    let matches = 0;
    menuItems.forEach((item) => {
        const text = (item.textContent + ' ' + item.dataset.category).toLowerCase();
        const categoryMatch = selectedCategory === 'All' ||
            (selectedCategory === 'Most popular' && item.dataset.popular === 'true') ||
            item.dataset.category === selectedCategory;
        const searchMatch = text.replace(/\s+/g, ' ').includes(searchQuery);
        const visible = categoryMatch && searchMatch;
        item.hidden = !visible;
        item.style.display = visible ? '' : 'none'; // Existing Flexbox overrides hidden otherwise.
        if (visible) matches++;
    });
    byId('no-results').hidden = matches !== 0;
    byId('menu-heading').textContent = searchQuery ? 'Search results (' + matches + ')' :
        (selectedCategory === 'All' ? 'All menu items' : selectedCategory);
    console.log('[Search]', { searchQuery, selectedCategory, matches });
}
function selectCategory(button) {
    selectedCategory = categoryNames[button.id];
    categoryButtons.forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
    });
    console.log('[Category]', button.id, selectedCategory);
    searchMenu();
}
// Keep live search; the form also supports the Search button and Enter.
searchInput.addEventListener('input', searchMenu);
byId('menu-search-form').addEventListener('submit', (event) => {
    event.preventDefault(); // Keep the current page and order data.
    searchMenu();
});
categoryButtons.forEach((button) => button.addEventListener('click', () => selectCategory(button)));

// 3. Pickup location selection.
function updateLocation() {
    byId('location-message').textContent = 'Pickup location: ' + pickupLocation.value;
    console.log('[Location]', pickupLocation.id, pickupLocation.value);
}
pickupLocation.addEventListener('change', updateLocation);
const branches = ['branch-hayward', 'branch-castro-valley', 'branch-san-leandro'];
branches.forEach((id, index) => {
    byId(id).querySelector('a').addEventListener('click', () => {
        pickupLocation.selectedIndex = index;
        updateLocation();
    });
});

// 4. Order management: read menu prices from HTML data-price (cents).
function money(cents) { return '$' + (cents / 100).toFixed(2); }
// Non-blocking notification: visible even when the order summary is off screen.
let alertTimer;
function showOrderAlert(message, warning = false) {
    orderAlert.textContent = message;
    orderAlert.classList.toggle('order-alert-warning', warning);
    orderAlert.hidden = false;
    clearTimeout(alertTimer);
    alertTimer = setTimeout(() => { orderAlert.hidden = true; }, 4000);
    console.log('[Order alert]', message);
}
function updateOrder(message, notify = true) {
    byId('order-count').textContent = orderCount;
    byId('header-count').textContent = orderCount;
    byId('order-total').textContent = money(orderTotal);
    orderMessage.textContent = message;
    byId('clear-order').disabled = orderCount === 0;
    const list = byId('order-items');
    list.textContent = '';
    Object.keys(order).forEach((id) => {
        const entry = order[id];
        const line = document.createElement('li');
        line.className = 'order-line';
        const details = document.createElement('div');
        details.className = 'order-line-details';
        const name = document.createElement('strong');
        name.textContent = entry.name;
        const quantity = document.createElement('span');
        quantity.textContent = entry.quantity + ' × ' + money(entry.price);
        details.append(name, quantity);
        const subtotal = document.createElement('strong');
        subtotal.className = 'order-line-price';
        subtotal.textContent = money(entry.quantity * entry.price);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'order-remove';
        remove.textContent = '− Remove one';
        remove.setAttribute('aria-label', 'Remove one ' + entry.name);
        remove.addEventListener('click', () => removeItem(id));
        line.append(details, subtotal, remove);
        list.appendChild(line);
    });
    list.hidden = orderCount === 0;
    if (notify) showOrderAlert(message + ' Total: ' + money(orderTotal));
    console.log('[Order]', { orderCount, orderTotal: money(orderTotal), items: JSON.stringify(order) });
}
function addItem(id, name, price, available) {
    if (!available) {
        orderMessage.textContent = name + ' is sold out.';
        showOrderAlert(name + ' is sold out.', true);
        console.warn('[Order] Unavailable:', id);
        return;
    }
    if (!order[id]) order[id] = { name, price, quantity: 0 };
    order[id].quantity++;
    orderCount++;
    orderTotal += price;
    updateOrder(name + ' added to your order.');
}
function removeItem(id) {
    if (!order[id]) return;
    const entry = order[id];
    entry.quantity--;
    orderCount--;
    orderTotal -= entry.price;
    if (entry.quantity === 0) delete order[id];
    updateOrder(entry.name + ' removed from your order.');
}
menuItems.forEach((item) => {
    const button = item.querySelector('button');
    button.addEventListener('click', () => {
        addItem(item.id, item.querySelector('h3').textContent.trim(),
            Number(item.dataset.price), !button.disabled && !item.querySelector('.availability').classList.contains('sold-out'));
    });
});
byId('order-special').addEventListener('click', () => addItem('special', 'Morning Coffee Combo', 900, true));
byId('clear-order').addEventListener('click', () => {
    Object.keys(order).forEach((id) => delete order[id]);
    orderCount = 0;
    orderTotal = 0;
    updateOrder('Your order has been cleared.');
});
// Add an itemized list without changing the existing HTML file.
const orderList = document.createElement('ul');
orderList.id = 'order-items';
orderList.setAttribute('aria-label', 'Selected menu items');
orderList.className = 'order-items';
byId('order-summary').appendChild(orderList);
// Live notification region remains in the DOM for screen readers.
const orderAlert = document.createElement('div');
orderAlert.id = 'order-alert';
orderAlert.className = 'order-alert';
orderAlert.setAttribute('role', 'status');
orderAlert.setAttribute('aria-live', 'polite');
orderAlert.hidden = true;
document.body.appendChild(orderAlert);

// 5. Customer satisfaction: choose stars, then submit a session-only rating.
const ratingButtons = document.querySelectorAll('#rating-buttons button');
const ratingMessage = byId('rating-message');
const submitRating = document.createElement('button');
submitRating.id = 'submit-rating';
submitRating.type = 'button';
submitRating.className = 'btn';
submitRating.textContent = 'Submit rating';
submitRating.disabled = true;
ratingMessage.before(submitRating);
const satisfaction = ['Select a rating', 'Very dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very satisfied'];
function paintStars() {
    ratingButtons.forEach((button, index) => {
        button.textContent = index < selectedRating ? '★' : '☆';
        button.setAttribute('aria-pressed', String(index + 1 === selectedRating));
    });
}
ratingButtons.forEach((button, index) => {
    button.disabled = false;
    button.style.cursor = 'pointer';
    button.addEventListener('click', () => {
        selectedRating = index + 1;
        paintStars();
        submitRating.disabled = false;
        ratingMessage.textContent = satisfaction[selectedRating] + ' — ' + selectedRating + ' stars selected.';
        console.log('[Rating selected]', button.id, selectedRating);
    });
});
submitRating.addEventListener('click', () => {
    if (selectedRating < 1 || selectedRating > 5) return;
    ratings.push(selectedRating);
    const average = ratings.reduce((sum, value) => sum + value, 0) / ratings.length;
    byId('average-rating').textContent = average.toFixed(1);
    byId('review-count').textContent = '3 sample reviews + ' + (ratings.length - 3) + ' demo rating(s)';
    const overviewStars = byId('rating-overview').querySelector('.review-stars');
    const rounded = Math.round(average);
    overviewStars.textContent = '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
    overviewStars.setAttribute('aria-label', 'Average rating: ' + average.toFixed(1) + ' out of 5 stars');
    const breakdown = byId('rating-breakdown').querySelectorAll('p strong');
    [ratings.filter(v => v === 5).length, ratings.filter(v => v === 4).length, ratings.filter(v => v <= 3).length].forEach((n, i) => {
        breakdown[i].textContent = n + (n === 1 ? ' rating' : ' ratings');
    });
    ratingMessage.textContent = 'Thank you for your demo ' + selectedRating + '-star rating!';
    console.log('[Rating submitted]', { rating: selectedRating, average: average.toFixed(1), count: ratings.length });
    selectedRating = 0;
    paintStars();
    submitRating.disabled = true;
});

// 6. Keep mobile navigation convenient and reveal linked sidebar content.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
        const target = byId(link.getAttribute('href').slice(1));
        if (target) {
            const disclosure = target.querySelector('details.sidebar-disclosure');
            if (disclosure) disclosure.open = true;
        }
        const mobileMore = link.closest('.mobile-more');
        if (mobileMore) mobileMore.open = false;
        console.log('[Navigation]', link.getAttribute('href'));
    });
});

// 7. Initialize dynamic text and log DOM integrity.
document.querySelector('.menu-demo-note').textContent = 'Search, filter and add items to your demo pickup order. No real purchases are made.';
byId('feedback-preview').querySelector('h3 + p').textContent = 'Choose a star rating, then submit your demo feedback.';
byId('rating-buttons').setAttribute('aria-label', 'Choose a satisfaction rating');
ratingMessage.setAttribute('role', 'status');
ratingMessage.textContent = 'Select a rating. Feedback resets when the page reloads.';
byId('no-results').setAttribute('role', 'status');
updateLocation();
updateOrder('Select an item to begin your demo order.', false);
searchMenu();
const allIds = Array.from(document.querySelectorAll('[id]'), element => element.id);
console.log('[DOM] Café initialized. IDs:', allIds.length, 'Unique:', new Set(allIds).size);
console.table(allIds.map(id => ({ id, tag: byId(id).tagName })));
if (new Set(allIds).size !== allIds.length) console.warn('[DOM] Duplicate IDs detected');
