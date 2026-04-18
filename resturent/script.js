// Current Date & Time
function updateDateTime() {
  const now = new Date();
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
                    hour: '2-digit', minute: '2-digit', second: '2-digit' };
  const el = document.getElementById('datetime');
  if (el) el.textContent = now.toLocaleString('en-US', options);
}
updateDateTime();
setInterval(updateDateTime, 1000);

// Reservation form confirmation popup
function submitReservation(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('res-name')?.value.trim();
  const email = document.getElementById('res-email')?.value.trim();
  const guests = document.getElementById('res-guests')?.value;
  const date = document.getElementById('res-date')?.value;
  const time = document.getElementById('res-time')?.value;
  if (!name || !email || !guests || !date || !time) {
    alert('Please fill in all required fields.');
    return;
  }
  document.getElementById('confirm-name').textContent = name;
  document.getElementById('confirm-email').textContent = email;
  document.getElementById('confirm-guests').textContent = guests;
  document.getElementById('confirm-date').textContent = date;
  document.getElementById('confirm-time').textContent = time;
  const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
  modal.show();
}

// Quantity selector
function changeQty(delta) {
  const input = document.getElementById('qty');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  if (val > 99) val = 99;
  input.value = val;
}

// Cart count (simple)
let cartCount = 0;
function addToCart(name) {
  cartCount++;
  const badge = document.getElementById('cart-badge');
  if (badge) badge.textContent = cartCount;
  alert(name + ' added to cart!');
}

// Newsletter
function subscribeNewsletter(e) {
  if (e) e.preventDefault();
  const email = document.getElementById('newsletter-email')?.value.trim();
  if (!email) { alert('Please enter your email.'); return; }
  alert('Thank you for subscribing! We will keep you updated.');
  document.getElementById('newsletter-email').value = '';
}
