(function () {
    "use strict";

    const formatPrice = (price) => price === null || price === undefined
        ? "-"
        : `₱${price}`;

    const createProductCard = (product) => {
        const card = document.createElement("div");
        card.className = "col-lg-6";

        const image = product.image
            ? `<img class="flex-shrink-0 img-fluid rounded" src="${product.image}" alt="${product.name}" style="width: 80px;">`
            : "";

        card.innerHTML = `
            <div class="d-flex align-items-center">
                ${image}
                <div class="w-100 d-flex flex-column text-start ${product.image ? "ps-4" : ""}">
                    <h5 class="d-flex justify-content-between border-bottom pb-2">
                        <span>${product.name}</span>
                        <span class="text-primary">${formatPrice(product.wholesale)}</span>
                    </h5>
                    <small class="fst-italic">RETAIL ${formatPrice(product.retail)}</small>
                </div>
            </div>`;

        return card;
    };

    const loadProducts = async () => {
        try {
            const response = await fetch("data/products.json");
            if (!response.ok) throw new Error(`Could not load products (${response.status})`);

            const data = await response.json();
            const productsContainer = document.getElementById("products-container");
            const bestSellersContainer = document.getElementById("best-sellers-container");

            if (productsContainer) {
                productsContainer.replaceChildren();

                data.categories.forEach((category) => {
                    const heading = document.createElement("div");
                    heading.className = "col-12 text-start";
                    heading.innerHTML = `<h3 class="section-title ff-secondary text-primary fw-normal">${category.name}</h3>`;
                    productsContainer.appendChild(heading);

                    category.products.forEach((product) => {
                        productsContainer.appendChild(createProductCard(product));
                    });
                });
            }

            if (bestSellersContainer) {
                const bestSellers = data.categories
                    .flatMap((category) => category.products)
                    .filter((product) => product.bestSeller);

                const row = bestSellersContainer.querySelector(".row");
                if (row) {
                    row.replaceChildren();
                    bestSellers.forEach((product) => row.appendChild(createProductCard(product)));
                }
            }
        } catch (error) {
            const containers = [
                document.getElementById("products-container"),
                document.getElementById("best-sellers-container")
            ].filter(Boolean);

            containers.forEach((container) => {
                container.innerHTML = `<div class="col-12 text-center"><p class="text-danger">Unable to load products.</p></div>`;
            });
            console.error(error);
        }
    };

    document.addEventListener("DOMContentLoaded", loadProducts);
})();
