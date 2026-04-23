if (document.getElementById("products")) {
  let container = document.getElementById("products");

  products.forEach(p => {
    container.innerHTML += `
      <div class="col-md-4 col-sm-6 mb-4">
        <div class="card shadow h-100 text-center p-3">
          <h5>${p.name}</h5>
          <p>$${p.price}</p>
          <button class="btn btn-primary" onclick="addToCart(${p.id})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}