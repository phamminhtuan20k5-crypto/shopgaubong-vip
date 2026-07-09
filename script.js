/* =========================================================
   TIỆM GẤU BÔNG — script.js
   Xử lý dùng chung cho mọi trang: giỏ hàng (localStorage),
   toast thông báo, nút lên đầu trang. Viết bằng jQuery.
   Yêu cầu: products.js phải được nạp TRƯỚC file này.
   ========================================================= */

const CART_KEY = "tiemgaubong_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  if (typeof renderCartPage === "function") renderCartPage();
}

function addToCart(productId, qty) {
  qty = qty || 1;
  var cart = getCart();
  cart[productId] = (cart[productId] || 0) + qty;
  saveCart(cart);
  var product = getProductById(productId);
  if (product) showToast('Đã thêm "' + product.name + '" vào giỏ 🧸');
}

function changeQty(productId, delta) {
  var cart = getCart();
  if (!cart[productId]) return;
  cart[productId] += delta;
  if (cart[productId] <= 0) delete cart[productId];
  saveCart(cart);
}

function setQty(productId, qty) {
  var cart = getCart();
  qty = parseInt(qty, 10);
  if (!qty || qty <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = qty;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  var cart = getCart();
  delete cart[productId];
  saveCart(cart);
}

function cartCountTotal(cart) {
  return Object.values(cart).reduce(function (sum, qty) { return sum + qty; }, 0);
}

function cartSubtotal(cart) {
  var total = 0;
  Object.keys(cart).forEach(function (id) {
    var p = getProductById(id);
    if (p) total += p.price * cart[id];
  });
  return total;
}

function updateCartCount() {
  var count = cartCountTotal(getCart());
  $(".cart-count").text(count);
}

/* ---------- ĐẶT HÀNG QUA ZALO (dùng ở trang giỏ hàng) ---------- */
function checkoutViaZalo() {
  var cart = getCart();
  var ids = Object.keys(cart);
  if (ids.length === 0) {
    showToast("Giỏ hàng đang trống, hãy chọn một bé gấu trước nhé 🧸");
    return;
  }
  var message = "Chào tiệm, mình muốn đặt: \n";
  ids.forEach(function (id) {
    var p = getProductById(id);
    if (!p) return;
    message += "- " + p.name + " x" + cart[id] + "\n";
  });
  message += "Tổng tạm tính: " + currency(cartSubtotal(cart));

  if (navigator.clipboard) {
    navigator.clipboard.writeText(message).catch(function () {});
  }
  window.open("https://zalo.me/" + SHOP_INFO.zaloPhone, "_blank");
  showToast("Đã sao chép đơn hàng — dán vào khung chat Zalo để gửi cho tiệm nhé!");
}

/* ---------- TOAST ---------- */
var toastTimer;
function showToast(text) {
  var $toast = $("#bearToast");
  $toast.text(text).addClass("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { $toast.removeClass("show"); }, 2600);
}

/* ---------- KHỞI TẠO CHUNG (jQuery) ---------- */
$(function () {
  updateCartCount();

  // Nút lên đầu trang: hiện khi cuộn xuống, ẩn khi ở đầu trang
  var $backToTop = $("#backToTop");
  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 400) {
      $backToTop.fadeIn(150).css("display", "flex");
    } else {
      $backToTop.fadeOut(150);
    }
  });
  $backToTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  // Đánh dấu link menu đang active theo trang hiện tại
  var current = window.location.pathname.split("/").pop() || "index.html";
  $(".navbar-bear .nav-link").each(function () {
    var href = $(this).attr("href");
    $(this).toggleClass("active", href === current);
  });
});
