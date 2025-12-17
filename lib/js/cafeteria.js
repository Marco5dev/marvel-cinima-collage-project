// Minimal JS for Cafeteria
// Item quantities
var items = {};

// Get tickets total from localStorage
var ticketsTotal = parseInt(localStorage.getItem('cinema_tickets_total')) || 0;
document.getElementById('tickets-total').textContent = '$' + ticketsTotal;

// Update quantity
function updateQty(item, change) {
    items[item] = (items[item] || 0) + change;
    if (items[item] < 0) items[item] = 0;
    
    document.getElementById('qty-' + item).textContent = items[item];
    updateTotals();
}

// Get item price from data attribute
function getPrice(item) {
    var prices = {
        'popcorn-small': 5,
        'popcorn-medium': 7,
        'popcorn-large': 10,
        'cola': 4,
        'sprite': 4,
        'water': 2,
        'juice': 5,
        'nachos': 8,
        'hotdog': 6,
        'candy': 3,
        'icecream': 5
    };
    return prices[item] || 0;
}

// Update totals
function updateTotals() {
    var cafeteriaTotal = 0;
    for (var item in items) {
        cafeteriaTotal += items[item] * getPrice(item);
    }
    
    document.getElementById('cafeteria-total').textContent = '$' + cafeteriaTotal;
    document.getElementById('grand-total').textContent = '$' + (ticketsTotal + cafeteriaTotal);
}

// Skip cafeteria
function skipCafeteria() {
    localStorage.setItem('cinema_cafeteria_total', 0);
    localStorage.setItem('cinema_cafeteria_items', '[]');
    location.href = 'payment.html';
}

// Proceed to payment
function proceedToPayment() {
    var cafeteriaTotal = 0;
    var itemsList = [];
    
    for (var item in items) {
        if (items[item] > 0) {
            cafeteriaTotal += items[item] * getPrice(item);
            itemsList.push(item + ' x' + items[item]);
        }
    }
    
    localStorage.setItem('cinema_cafeteria_total', cafeteriaTotal);
    localStorage.setItem('cinema_cafeteria_items', JSON.stringify(itemsList));
    location.href = 'payment.html';
}

// Initialize totals
updateTotals();
