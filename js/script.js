// ===== MOBILE NAVIGATION =====
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('nav-open');
});

// Close menu when clicking outside (mobile)
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
    nav.classList.remove('nav-open');
  }
});

// ===== SCROLL ANIMATION =====
const animated = document.querySelectorAll(".animate");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.2 });

animated.forEach(el => observer.observe(el));

// ===== PRICE CALCULATOR =====
const servicePrices = { wash: 500, dry: 800, iron: 300 };
const service = document.getElementById("service");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");

function calculatePrice() {
  const price = servicePrices[service.value] || 0;
  total.textContent = price * (quantity.value || 0);
}

service?.addEventListener("change", calculatePrice);
quantity?.addEventListener("input", calculatePrice);

// ===== WHATSAPP BOOKING =====
document.getElementById("bookingForm")?.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const address = document.getElementById("address");
  const date = document.getElementById("date");
  const time = document.getElementById("time");
  const delivery = document.getElementById("delivery");
  const note = document.getElementById("note");

  const msg = `
Laundry Pickup Request:
Name: ${name.value}
Phone: ${phone.value}
Address: ${address.value}
Date: ${date.value}
Time: ${time.value}
Service: ${service.options[service.selectedIndex].text}
Delivery: ${delivery.options[delivery.selectedIndex].text}
Quantity: ${quantity.value}
Total: ₦${total.textContent}
Note: ${note.value || 'N/A'}
  `;

  const phoneNumber = "2349069190561"; // Change to your WhatsApp number
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;

  window.open(url, "_blank");

  // Confirmation message
  const confirmation = document.getElementById("confirmation");
  confirmation.textContent = "Booking sent successfully! Check WhatsApp.";
  this.reset();
  total.textContent = 0;
});




