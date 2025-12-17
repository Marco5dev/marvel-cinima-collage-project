// Minimal JS for Seat Selection
// Get URL params
var params = new URLSearchParams(location.search);
var movie = params.get('movie') || 'Unknown';
var price = parseInt(params.get('price')) || 15;
var title = params.get('title') || movie.replace(/-/g, ' ').toUpperCase();

// Display movie info
document.getElementById('movie-title').textContent = title;
document.getElementById('base-price').textContent = '$' + price;

// Selected seats array
var selected = [];

// Random occupied seats (for demo)
var occupied = [4, 15, 23, 37, 45, 56, 67, 78, 84, 92];

// Generate 100 seats (10 rows x 10 cols)
var container = document.getElementById('seats-container');
for (var i = 0; i < 100; i++) {
    var seat = document.createElement('div');
    var row = Math.floor(i / 10) + 1;
    var col = (i % 10) + 1;
    var isVip = row <= 2;
    
    seat.className = 'seat ' + (isVip ? 'vip' : 'regular');
    seat.textContent = row + '-' + col;
    seat.dataset.id = i;
    seat.dataset.row = row;
    seat.dataset.vip = isVip;
    
    if (occupied.indexOf(i) !== -1) {
        seat.classList.add('occupied');
    } else {
        seat.onclick = function() { toggleSeat(this); };
    }
    
    container.appendChild(seat);
}

// Toggle seat selection
function toggleSeat(seat) {
    var id = parseInt(seat.dataset.id);
    var idx = selected.indexOf(id);
    
    if (idx === -1) {
        selected.push(id);
        seat.classList.add('selected');
    } else {
        selected.splice(idx, 1);
        seat.classList.remove('selected');
    }
    
    updateSummary();
}

// Update summary display
function updateSummary() {
    var seatsText = selected.length ? selected.map(function(id) {
        var row = Math.floor(id / 10) + 1;
        var col = (id % 10) + 1;
        return row + '-' + col;
    }).join(', ') : 'None';
    
    var total = 0;
    selected.forEach(function(id) {
        var row = Math.floor(id / 10) + 1;
        total += price + (row <= 2 ? 10 : 0);
    });
    
    document.getElementById('selected-seats').textContent = seatsText;
    document.getElementById('total-price').textContent = '$' + total;
    document.getElementById('proceed-btn').disabled = selected.length === 0;
}

// Proceed to cafeteria
function proceedToCafeteria() {
    var seatNames = selected.map(function(id) {
        var row = Math.floor(id / 10) + 1;
        var col = (id % 10) + 1;
        return row + '-' + col;
    });
    
    var total = 0;
    selected.forEach(function(id) {
        var row = Math.floor(id / 10) + 1;
        total += price + (row <= 2 ? 10 : 0);
    });
    
    // Save to localStorage
    localStorage.setItem('cinema_movie', title);
    localStorage.setItem('cinema_seats', JSON.stringify(seatNames));
    localStorage.setItem('cinema_tickets_total', total);
    
    location.href = 'cafeteria.html';
}
