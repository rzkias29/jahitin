
document.addEventListener("DOMContentLoaded", async () => {

    const productContainer = document.getElementById("productContainer");
    const modal = document.getElementById("productModal");
    const closeButton = document.getElementById("closeModal");
    const orderButton = document.getElementById("orderButton");

    let selectedProduct = null;

    // FORMAT RUPIAH
    function formatRupiah(price) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(Number(price) || 0);
    }

    // AMANKAN TEKS
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    // PESAN KATALOG
    function showMessage(message) {
        productContainer.innerHTML = `
            <p class="catalog-message">${escapeHTML(message)}</p>
        `;
    }

    // TAMPILKAN DETAIL PRODUK
    function showProductDetail(product) {

        selectedProduct = product;

        document.getElementById("detailImage").src =
            product.image_url || "";

        document.getElementById("detailName").textContent =
            product.name || "";

        document.getElementById("detailCategory").textContent =
            product.category || "";

        document.getElementById("detailDescription").textContent =
            product.description || "Belum ada deskripsi produk.";

        document.getElementById("detailPrice").textContent =
            formatRupiah(product.price);

        // Kolom ini belum tersedia pada tabel products
        document.getElementById("detailMaterial").textContent = "-";
        document.getElementById("detailColor").textContent = "-";
        document.getElementById("detailSize").textContent = "-";

        modal.style.display = "flex";
    }

    // AMBIL DATA PRODUK DARI SUPABASE
    async function loadProducts() {

        try {

            const { data: products, error } = await jahitinDB
                .from("products")
                .select("*")
                .eq("is_active", true)
                .order("created_at", {
                    ascending: false
                });

            if (error) {
                throw error;
            }

            // BELUM ADA PRODUK
            if (!products || products.length === 0) {
                showMessage("Belum ada produk yang tersedia.");
                return;
            }

            // TAMPILKAN PRODUK
            productContainer.innerHTML = products.map(product => `

                <div class="product-card">

                    <div class="product-image">

                        <img
                            src="${escapeHTML(product.image_url || "")}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy"
                        >

                        <span class="product-category">
                            ${escapeHTML(product.category)}
                        </span>

                    </div>

                    <div class="product-info">

                        <h3>
                            ${escapeHTML(product.name)}
                        </h3>

                        <p>
                            ${escapeHTML(
                                product.description ||
                                "Belum ada deskripsi produk."
                            )}
                        </p>

                        <div class="product-bottom">

                            <strong>
                                ${formatRupiah(product.price)}
                            </strong>

                            <button
                                class="detail-btn"
                                type="button"
                                data-product-id="${escapeHTML(product.id)}">

                                Detail →

                            </button>

                        </div>

                    </div>

                </div>

            `).join("");

            // AKTIFKAN TOMBOL DETAIL
            productContainer.querySelectorAll(".detail-btn")
                .forEach(button => {

                    button.addEventListener("click", () => {

                        const product = products.find(item =>
                            String(item.id) === button.dataset.productId
                        );

                        if (product) {
                            showProductDetail(product);
                        }

                    });

                });

        } catch (error) {

            console.error("Gagal memuat katalog:", error);

            showMessage(
                "Gagal memuat produk. Silakan periksa koneksi database."
            );

        }

    }

    // TUTUP MODAL
    closeButton.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // TUTUP MODAL KETIKA KLIK DI LUAR KONTEN
    modal.addEventListener("click", event => {

        if (event.target === modal) {
            modal.style.display = "none";
        }

    });

    // TOMBOL PESAN PRODUK
    orderButton.addEventListener("click", () => {

        if (!selectedProduct) return;

        window.location.href =
            "layanan.html?produk=" +
            encodeURIComponent(selectedProduct.name);

    });

    // TAHUN FOOTER
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // JALANKAN KATALOG
    await loadProducts();

});
