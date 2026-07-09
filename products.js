/* =========================================================
   TIỆM GẤU BÔNG — products.js
   Dữ liệu sản phẩm dùng chung cho: trang chủ, danh mục, chi tiết
   sản phẩm, giỏ hàng. Sửa/thêm/bớt sản phẩm ngay tại đây.
   ========================================================= */

const PRODUCTS = [
  { id: "sp01", name: "Gấu Teddy Cổ Điển", category: "gau", price: 259000, oldPrice: 329000, image: "images/gau-teddy-co-dien.jpg", isNew: true, meta: "Size 35cm · Nâu mật ong", rating: 5, desc: "Gấu Teddy dáng cổ điển, vải nỉ Hàn Quốc mềm mịn, nhồi bông tơ siêu bông. Phù hợp làm quà tặng cho mọi lứa tuổi." },
  { id: "sp02", name: "Gấu Bông Capybara", category: "gau", price: 289000, oldPrice: null, image: "images/gau-capybara.jpg", isNew: true, meta: "Size 40cm · Nâu xám", rating: 5, desc: "Mẫu gấu bông hình capybara đang hot, form tròn dễ thương, chất vải dày dặn không xù lông sau giặt." },
  { id: "sp03", name: "Gấu Trúc Panda", category: "gau", price: 245000, oldPrice: null, image: "images/gau-truc-panda.jpg", isNew: false, meta: "Size 30cm · Trắng đen", rating: 4, desc: "Gấu trúc panda mắt to tròn, lông vải mềm mịn, an toàn cho bé từ 3 tuổi." },
  { id: "sp04", name: "Thỏ Bông Tai Dài", category: "thu", price: 199000, oldPrice: 249000, image: "images/tho-bong-tai-dai.jpg", isNew: false, meta: "Size 45cm · Kem", rating: 5, desc: "Thỏ bông tai dài mềm rũ, thân hình thon dài ôm vừa tay, phù hợp làm gối ôm mini." },
  { id: "sp05", name: "Cún Bông Corgi", category: "thu", price: 275000, oldPrice: null, image: "images/cun-bong-corgi.jpg", isNew: true, meta: "Size 32cm · Vàng bò", rating: 5, desc: "Chú cún Corgi chân ngắn đáng yêu, may tỉ mỉ từng chi tiết, form đứng vững chãi." },
  { id: "sp06", name: "Gấu Bông Size Đại 1m2", category: "gau", price: 890000, oldPrice: 1050000, image: "images/gau-bong-size-dai.jpg", isNew: false, meta: "Size 120cm · Nâu sữa", rating: 5, desc: "Gấu bông khổ đại 1m2, món quà gây bất ngờ cho dịp đặc biệt, ôm vừa cả người lớn." },
  { id: "sp07", name: "Set Gấu Đôi Couple", category: "doi", price: 399000, oldPrice: null, image: "images/set-gau-doi-couple.jpg", isNew: true, meta: "2 bé 25cm · Có nơ", rating: 5, desc: "Set 2 gấu đôi phối áo/nơ đồng bộ, món quà couple ý nghĩa cho ngày kỷ niệm." },
  { id: "sp08", name: "Gối Ôm Hình Gấu", category: "doi", price: 219000, oldPrice: null, image: "images/goi-om-hinh-gau.jpg", isNew: false, meta: "Size 60cm · Đa màu", rating: 4, desc: "Gối ôm hình gấu bông mềm mại, chất liệu thoáng mát, giặt máy được." },
];

const SHOP_INFO = {
  // Đổi số điện thoại Zalo thật của tiệm (định dạng 84 + số, bỏ số 0 đầu)
  zaloPhone: "8490000000",
};

function currency(n) {
  return n.toLocaleString("vi-VN") + "₫";
}

function getProductById(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

/* Trả về HTML một thẻ sản phẩm (Bootstrap column), dùng jQuery ở nơi gọi để append */
function productCardHTML(p, colClass) {
  colClass = colClass || "col-6 col-md-4 col-lg-3";
  var priceHTML = (p.oldPrice ? '<span class="old">' + currency(p.oldPrice) + '</span>' : '') + currency(p.price);
  return (
    '<div class="' + colClass + '">' +
      '<div class="product-card">' +
        '<a href="chi-tiet-san-pham.html?id=' + p.id + '" class="text-decoration-none">' +
          '<div class="product-photo-wrap">' +
            (p.isNew ? '<span class="badge-new">Mới</span>' : '') +
            '<img src="' + p.image + '" alt="' + p.name + '" class="w-100 h-100" style="object-fit:cover;" onerror="this.onerror=null;this.src=\'images/placeholder-gau.svg\';">' +
          '</div>' +
        '</a>' +
        '<div class="product-info">' +
          '<a href="chi-tiet-san-pham.html?id=' + p.id + '" class="text-decoration-none text-dark-brown"><h3>' + p.name + '</h3></a>' +
          '<p class="product-meta">' + p.meta + '</p>' +
          '<div class="product-price-row">' +
            '<span class="product-price">' + priceHTML + '</span>' +
            '<button class="add-to-cart" aria-label="Thêm ' + p.name + ' vào giỏ" onclick="addToCart(\'' + p.id + '\')">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}
