 // ---------------- Hamburger Menu ----------------
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // ---------------- Cart System ----------------
    let cart = [];

    function addToCart(bundleName, price) {
      cart.push({bundleName, price});
      alert(bundleName + " added to cart!");
      updateCartDisplay();
      updateWhatsAppLink();
    }

    function updateCartDisplay() {
      const cartDiv = document.getElementById('cart');
      if(cart.length === 0) {
        cartDiv.innerHTML = "Your Cart is Empty";
        return;
      }
      let html = "Your Cart:<br>";
      let total = 0;
      cart.forEach((item, index) => {
        html += `${index+1}. ${item.bundleName} - GH₵${item.price}<br>`;
        total += item.price;
      });
      html += `<br><strong>Total: GH₵${total}</strong><br>`;
      html += "<em>Note: GH₵5 deposit required per order.</em>";
      cartDiv.innerHTML = html;
    }

    // ---------------- WhatsApp Order Link ----------------
    function updateWhatsAppLink() {
      const whatsappBtn = document.getElementById('whatsappBtn');
      if(cart.length === 0) {
        whatsappBtn.href = "#";
        return;
      }
      let message = "Hello, I want to order the following bundles:\n";
      let total = 0;
      cart.forEach((item,index)=>{
        message += `${index+1}. ${item.bundleName} - GH₵${item.price}\n`;
        total += item.price;
      });
      message += `Total: GH₵${total} \nI will pay GH₵5 deposit before pickup.`;
      let phone = "233XXXXXXXXX"; // <-- Replace with your phone number
      whatsappBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }


    document.addEventListener("DOMContentLoaded", function() {
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });
    });

    document.addEventListener("DOMContentLoaded", function() {
  // ---------------- Hamburger ----------------
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // ---------------- Cart ----------------
  let cart = [];

  window.addToCart = function(bundleName, price) {
    cart.push({bundleName, price});
    alert(bundleName + " added to cart!");
    updateCartDisplay();
    updateWhatsAppLink();
  }

  function updateCartDisplay() {
    const cartDiv = document.getElementById('cart');
    if(cart.length === 0) {
      cartDiv.innerHTML = "Your Cart is Empty";
      return;
    }
    let html = "Your Cart:<br>";
    let total = 0;
    cart.forEach((item,index)=>{
      html += `${index+1}. ${item.bundleName} - GH₵${item.price}<br>`;
      total += item.price;
    });
    let deposit = cart.length * 5;
    html += `<br><strong>Total: GH₵${total}</strong><br>`;
    html += `<strong>GH₵5 deposit per bundle: GH₵${deposit}</strong><br>`;
    html += "<em>Note: Deposit required before pickup.</em>";
    cartDiv.innerHTML = html;
  }

  function updateWhatsAppLink() {
    const whatsappBtn = document.getElementById('whatsappBtn');
    if(cart.length === 0) { whatsappBtn.href = "#"; return; }
    let message = "Hello, I want to order the following bundles:\n";
    let total = 0;
    cart.forEach((item,index)=>{
      message += `${index+1}. ${item.bundleName} - GH₵${item.price}\n`;
      total += item.price;
    });
    let deposit = cart.length * 5;
    message += `Total: GH₵${total}\nDeposit: GH₵${deposit} (GH₵5 per bundle)\nI will pay the deposit before pickup.`;
    let phone = "233XXXXXXXXX"; // <-- Replace with your number
    whatsappBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  // ---------------- Saturday Pickup Countdown ----------------
  function updateCountdown() {
    const countdownDiv = document.getElementById("countdown");
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 6 = Saturday
    let nextSaturday = new Date();
    if(day === 6) {
      nextSaturday.setDate(now.getDate() + 7);
    } else {
      nextSaturday.setDate(now.getDate() + (6 - day));
    }
    nextSaturday.setHours(14,0,0,0); // 2 PM pickup
    const diff = nextSaturday - now;
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const minutes = Math.floor((diff / (1000*60)) % 60);
    countdownDiv.innerHTML = `Next Pickup: Saturday at 2 PM | Time Left: ${days}d ${hours}h ${minutes}m`;
  }

  updateCountdown();
  setInterval(updateCountdown, 60000); // update every minute
});