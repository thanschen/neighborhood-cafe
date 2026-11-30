# NEIGHBORHOOD CAFÉ

**Version 3.7 | Front-End Development — Assignment 02**

Good coffee. Cozy moments.

A mobile-friendly, fictional neighborhood café portal built from scratch with HTML5, CSS3 and vanilla JavaScript. Customers can browse food and drinks, search the menu, choose a pickup location, manage a demo order and provide a satisfaction rating. Coffee articles and equipment recommendations complement the café experience without distracting from the menu.


No npm installation, API key, database or backend is required. Internet access is needed for external photographs and destination links.

## Project structure

```text
neighborhood-cafe/
├── index.html                         # Semantic page structure and unique IDs
├── style.css                          # Responsive Flexbox styling
├── script.js                          # DOM interaction and business logic
├── README.md                          # Project documentation
├── Neighborhood_Cafe_HTML_Prompt.txt  # HTML development prompt
├── Neighborhood_Cafe_CSS_Prompt.txt   # CSS development prompt
└── images/
    ├── gear-espresso.svg
    ├── gear-drip.svg
    └── gear-manual.svg
```

## Main features

- Compact hero, prominent View Menu link and same-page navigation.
- Six horizontal menu items with right-side photographs, descriptions, prices and availability.
- Live, case-insensitive menu search and category filters: Most popular, All, Coffee, Tea & Matcha, Bakery and Meals.
- Three fictional pickup locations: Hayward, Castro Valley and San Leandro.
- Morning Coffee Combo special ($9.00).
- Itemized demo order with quantity, unit price, subtotal, total, individual removal and clear order.
- Non-blocking order notifications that disappear after four seconds.
- Customer reviews, selectable stars, dynamic average and rating distribution.
- Collapsible Coffee Journal and Coffee Gear sections, with external reading and purchasing links.
- Three local SVG equipment illustrations.
- Mobile bottom navigation for convenient menu and order access.

## Menu data

| Item | Category | Price | Availability |
|---|---|---:|---|
| Maple Oat Latte | Coffee | $5.50 | Available |
| Vanilla Iced Latte | Coffee | $5.75 | Available |
| Honey Croissant | Bakery | $4.50 | Available |
| Garden Breakfast Toast | Meals | $8.95 | Sold out |
| Garden Matcha | Tea & Matcha | $6.00 | Available |
| Blueberry Lemon Muffin | Bakery | $3.75 | Available |

## Technical design

HTML defines the page structure, navigation targets and menu metadata. CSS uses Flexbox, media queries and consistent cream, sage, forest-green and espresso-brown colors. JavaScript reads the HTML and updates the DOM directly. The HTML links the stylesheet and loads the script with `defer` so elements exist before initialization.

| Screen width | Layout |
|---|---|
| Up to 600px | Single-column menu; fixed mobile navigation; supporting content below menu |
| 601–1024px | Two menu columns; supporting sections below main content |
| 1025px and above | Two menu columns within the main area; approximately 75/25 main/sidebar split |
| 1280px and above | Larger menu thumbnails (120 × 120px) |

Native `details` and `summary` elements let visitors expand or collapse supporting content. Equipment thumbnails are 64 × 64px on mobile and 72 × 72px on larger screens.

## JavaScript and DOM reference

| Function | Responsibility |
|---|---|
| `searchMenu()` | Normalize search input, combine category and query matching, update heading and empty state |
| `selectCategory(button)` | Update selected category and active tab, then search |
| `updateLocation()` | Read pickup selector and display location |
| `money(cents)` | Format integer cents as dollars |
| `addItem(id, name, price, available)` | Validate availability and increment order |
| `removeItem(id)` | Remove one unit and update totals |
| `updateOrder(message, notify)` | Render counts, prices and itemized order lines |
| `showOrderAlert(message, warning)` | Display notification and restart its four-second timer |
| `paintStars()` | Render selected rating stars |

The rating submission listener updates the average, review count and rating breakdown. Ratings start with fictional values `[5, 5, 4]`. Prices are stored in integer cents to avoid floating-point rounding issues.

### Important DOM IDs

| ID | Purpose |
|---|---|
| `menu-search` | Search query input |
| `menu-list`, `menu-heading`, `no-results` | Menu container, heading and empty state |
| `menu-categories`, `filter-all`, `filter-coffee`, `filter-tea`, `filter-bakery`, `filter-meals`, `filter-most-popular` | Category controls |
| `pickup-location`, `location-message` | Location selection and status |
| `order-special`, `order-summary`, `order-count`, `header-count`, `order-total`, `order-message`, `clear-order` | Ordering controls |
| `average-rating`, `review-count`, `rating-breakdown`, `rate-1` through `rate-5`, `rating-message` | Rating controls |
| `coffee-sidebar`, `mobile-navigation` | Responsive layout |
| `order-items`, `order-alert`, `submit-rating` | Elements created dynamically by JavaScript |

JavaScript uses `getElementById()`, `querySelector()`, `querySelectorAll()`, `textContent`, `value`, `dataset`, `classList.toggle()`, `addEventListener()`, `createElement()` and `appendChild()`. Search uses `trim()`, `toLowerCase()` and `includes()`.

### Debugging logs

The developer console records `[DOM]`, `[Search]`, `[Category]`, `[Location]`, `[Order]`, `[Order alert]`, `[Rating selected]`, `[Rating submitted]` and `[Navigation]`. Initialization prints a table of IDs and warns if duplicates exist.

Try these commands in the browser console:

```javascript
document.getElementById('menu-search').value
document.getElementById('order-total').textContent
document.querySelectorAll('#menu-list .menu-item').length
```

## Manual test checklist

These are expected results for testing the downloaded portal, not a claim that every test was rerun for this documentation release.

| Action | Expected result |
|---|---|
| Open page with All selected | Six items visible |
| Search ` LATTE ` | Two latte results |
| Select Bakery with empty search | Two bakery items |
| Search Latte within Bakery | No matching items |
| Select Most popular with empty search | Four items |
| Add three Honey Croissants to an empty order | 3 items, $13.50, confirmation toast |
| Remove one croissant | 2 items, $9.00 |
| Add morning combo | 3 items, $18.00 |
| Clear order | 0 items, $0.00 |
| Inspect sold-out toast | Add button disabled |
| Change pickup location | Location message changes |
| Submit five stars after fresh reload | Average 4.8, one demo rating added |
| Resize to 1440, 768, 393 and 320px | Responsive layout, no horizontal page overflow expected |
| Expand/collapse Journal and Gear | Supporting content opens and closes |
| Refresh browser | Order and demo ratings reset |

### Verification for this package

- JavaScript syntax checked with `node --check`.
- Static HTML IDs, internal anchors and local asset paths checked.
- Website source files retained from Version 3.7 without functional changes.
- Live browser interaction tests and external URL checks were not rerun in this packaging step.

## Images, articles and product links

Café and food photographs use fixed `images.unsplash.com` URLs. Their individual source pages and licenses have not been verified. Review the [Unsplash license](https://unsplash.com/license) and verify each photograph before public or commercial use. Local equipment SVGs are generic project illustrations, not manufacturer photographs. Replace images only with photographs you have permission to use; keep meaningful alt text.

Coffee Journal links point to the National Coffee Association, Specialty Coffee Association and Harvard's Nutrition Source. The site contains short original summaries rather than full copied articles. Coffee Gear links point to Breville, Moccamaster and AeroPress. Purchases take place outside the portal; no affiliate relationship or current product price is represented. External links may change.

## Limitations

This is a classroom demonstration, not an operating café. Locations, hours, prices, reviews and ratings are sample content. Orders and ratings exist only during the current page session. No payment, checkout submission, customer account, persistent storage or real order fulfillment is implemented. Console logs are local debugging output, not permanent analytics. No software license for redistribution is specified by this README.

## Assignment summary (six lines)

- NEIGHBORHOOD CAFÉ is an original responsive café menu website.
- HTML provides navigation, menu entries, ordering controls and supporting content.
- CSS uses Flexbox, consistent colors and responsive media queries.
- JavaScript implements live search, category filters and pickup location selection.
- DOM methods update order quantities, totals, notifications and satisfaction ratings.
- The project is front-end only and can be demonstrated directly in a browser.



## Website Screenshots

### 1. Neighborhood Cafe Website 

![Neighborhood-Cafe Homepage](images/neighborhood-cafe_add_home.png)

### 2. Menu Items

![Neighborhood-Cafe Menu Items](images/neighborhood-cafe_menu_items.png)

### 3. Menu Items Interaction

![Neighborhood-Cafe Menu Items](images/neighborhood-cafe_add_menu_item.png)

### 4. Menu Search Functionality

![Neighborhood-Cafe Search Results](images/neighborhood-cafe_search_functionaliity.png)

### 5. Welcome Messages

![Neighborhood-Cafe Availability](images/neighborhood-cafe_greeting.png)

### 6. Availability Messages

![Neighborhood-Cafe Availability](images/neighborhood-cafe_availability.png)

### 7. Locations

![Neighborhood-Cafe Locations](images/neighborhood-cafe_locations.png)

### 8. Ratings

![Neighborhood-Cafe Ratings](images/neighborhood-cafe_ratings.png)

### 9. Console Logs

![Neighborhood-Cafe Console Logs](images/neighborhood-cafe_console_logs.png)



