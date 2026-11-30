
// ======================================
// JAHITIN - JAVASCRIPT UTAMA
// ======================================


// 1. MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });
}


// 2. TAHUN OTOMATIS PADA FOOTER
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 3. DATA PRODUK KATALOG

const products = [
    {
        category: "BATIK",
        name: "Batik Pria Motif Klasik",
        description: "Kemeja batik dengan perpaduan motif tradisional dan tampilan elegan. Cocok untuk acara formal, kerja, maupun kegiatan keluarga.",
        price: "Rp175.000",
        material: "Katun Batik",
        color: "Cokelat dan kombinasi motif",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "KEMEJA",
        name: "Kemeja Formal Putih",
        description: "Kemeja putih dengan desain bersih dan potongan rapi. Pilihan tepat untuk bekerja, acara resmi, maupun kebutuhan seragam.",
        price: "Rp160.000",
        material: "Katun / Oxford",
        color: "Putih",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "BATIK",
        name: "Batik Pink Edition",
        description: "Kemeja batik bernuansa pink dengan motif menarik. Memberikan kesan segar dan modern untuk acara formal maupun semi-formal.",
        price: "Rp175.000",
        material: "Katun Batik",
        color: "Pink dan kombinasi motif",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "BATIK",
        name: "Batik Maroon Edition",
        description: "Kemeja batik dengan nuansa maroon yang memberikan kesan dewasa dan berkelas. Cocok untuk acara resmi dan pertemuan penting.",
        price: "Rp185.000",
        material: "Katun Batik",
        color: "Maroon dan kombinasi motif",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "KEBAYA",
        name: "Kebaya Modern Blue",
        description: "Kebaya bernuansa biru dengan tampilan anggun dan elegan. Cocok untuk wisuda, acara keluarga, pesta, maupun perayaan spesial.",
        price: "Rp425.000",
        material: "Brokat / Tile",
        color: "Biru",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "DRESS",
        name: "Elegant Blue Long Dress",
        description: "Dress panjang bernuansa biru dengan tampilan feminin dan anggun. Pilihan menarik untuk pesta, acara formal, dan momen spesial.",
        price: "Rp275.000",
        material: "Satin / Ceruty",
        color: "Biru",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "KEBAYA",
        name: "Kebaya Modern Green",
        description: "Kebaya bernuansa hijau dengan kesan natural dan elegan. Cocok untuk wisuda, acara adat, pesta, dan berbagai acara istimewa.",
        price: "Rp425.000",
        material: "Brokat / Tile",
        color: "Hijau",
        size: "S, M, L, XL, Custom"
    }
];



// 4. MODAL DETAIL PRODUK (KHUSUS KATALOG)
const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const detailButtons = document.querySelectorAll(".detail-btn");

if (modal && closeModal) {

    detailButtons.forEach(function (button, index) {
        button.addEventListener("click", function (event) {
            event.preventDefault();

            const product = products[index];
            const card = button.closest(".product-card");

            if (!product || !card) return;

            const image = card.querySelector("img");

            document.getElementById("detailImage").src = image ? image.src : "";
            document.getElementById("detailName").textContent = product.name;
            document.getElementById("detailCategory").textContent = product.category;
            document.getElementById("detailDescription").textContent = product.description;
            document.getElementById("detailPrice").textContent = product.price;
            document.getElementById("detailMaterial").textContent = product.material;
            document.getElementById("detailColor").textContent = product.color;
            document.getElementById("detailSize").textContent = product.size;

            modal.classList.add("active");
        });
    });

    closeModal.addEventListener("click", function () {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            modal.classList.remove("active");
        }
    });
}


// 5. DATA HARGA PESANAN
const basePrices = {
    batik: 175000,
    kemeja: 160000,
    dress: 275000,
    kebaya: 425000,
    jas: 850000
};

const fabricPrices = {
    katun: 0,
    satin: 25000,
    brokat: 75000,
    wool: 100000,
    polyester: 0,
    ceruty: 25000,
    custom: 0
};

const modelPrices = {
    standard: 0,
    detail: 50000,
    complex: 100000
};

const baseDays = {
    batik: 5,
    kemeja: 3,
    dress: 7,
    kebaya: 10,
    jas: 10
};


// 6. FUNGSI FORMAT RUPIAH
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}


// 7. FORM LAYANAN (KHUSUS HALAMAN LAYANAN)
const customForm = document.getElementById("customForm");

if (customForm) {

    const clothingType = document.getElementById("clothingType");
    const clothingModel = document.getElementById("clothingModel");
    const fabricType = document.getElementById("fabricType");
    const orderQuantity = document.getElementById("orderQuantity");

    const basePriceElement = document.getElementById("basePrice");
    const additionalPriceElement = document.getElementById("additionalPrice");
    const totalQuantityElement = document.getElementById("totalQuantity");
    const totalPriceElement = document.getElementById("totalPrice");
    const estimatedTimeElement = document.getElementById("estimatedTime");

    const designImage = document.getElementById("designImage");
    const imagePreview = document.getElementById("imagePreview");

    let previewURL = null;

    // TUTUP JIKA KLIK DI LUAR KOTAK
    const successModal = document.getElementById("successModal");

    if (successModal) {
        successModal.onclick = function (event) {
            if (event.target === successModal) {
                successModal.classList.remove("active");
            }
        };
    }

    // ======================================
    // KONTROL POPUP SUKSES
    // ======================================

    document.addEventListener("click", function (event) {

        // Jika tombol MENGERTI diklik
        if (event.target.closest("#closeSuccess")) {

            const modal = document.getElementById("successModal");

            if (modal) {
                modal.classList.remove("active");
            }
        }

        // Jika area luar kotak diklik
        const modal = document.getElementById("successModal");

        if (modal && event.target === modal) {
            modal.classList.remove("active");
        }

    });

    // ======================================
    // POPUP VALIDASI FORM JAHITIN
    // ======================================

    const validationModal = document.getElementById("validationModal");
    const validationMessage = document.getElementById("validationMessage");
    const closeValidation = document.getElementById("closeValidation");

    if (customForm && validationModal) {

        // Nonaktifkan pesan validasi bawaan browser
        customForm.setAttribute("novalidate", "true");

        customForm.addEventListener("submit", function (event) {

            if (!customForm.checkValidity()) {
                event.preventDefault();

                const invalidField = customForm.querySelector(":invalid");

                let message = "Silakan lengkapi semua data pesanan yang wajib diisi.";

                if (invalidField) {
                    const label = customForm.querySelector(
                        `label[for="${invalidField.id}"]`
                    );

                    const fieldName = label
                        ? label.textContent.trim()
                        : invalidField.getAttribute("placeholder");

                    if (fieldName) {
                        message = "Mohon lengkapi bagian " + fieldName + " terlebih dahulu.";
                    }
                }

                validationMessage.textContent = message;
                validationModal.classList.add("active");

                return;
            }
        });

        // Tombol mengerti
        if (closeValidation) {
            closeValidation.addEventListener("click", function () {
                validationModal.classList.remove("active");
            });
        }

        // Tutup ketika klik area luar
        validationModal.addEventListener("click", function (event) {
            if (event.target === validationModal) {
                validationModal.classList.remove("active");
            }
        });
    }

    // 8. MENGHITUNG ESTIMASI OTOMATIS
    function calculateEstimate() {

        const type = clothingType.value;
        const model = clothingModel.value;
        const fabric = fabricType.value;

        const quantity = Math.max(
            1,
            Math.min(100, parseInt(orderQuantity.value) || 1)
        );

        if (!type || !basePrices[type]) {
            basePriceElement.textContent = "Rp0";
            additionalPriceElement.textContent = "Rp0";
            totalQuantityElement.textContent = quantity + " pcs";
            totalPriceElement.textContent = "Rp0";
            estimatedTimeElement.textContent = "Belum dihitung";
            return null;
        }

        const basePrice = basePrices[type];
        const fabricPrice = fabricPrices[fabric] || 0;
        const modelPrice = modelPrices[model] || 0;

        const additionalPrice = fabricPrice + modelPrice;
        const totalPrice = (basePrice + additionalPrice) * quantity;

        let extraDays = 0;

        if (model === "detail") extraDays = 2;
        if (model === "complex") extraDays = 4;

        const estimatedDays = baseDays[type] + extraDays;

        basePriceElement.textContent = formatRupiah(basePrice);
        additionalPriceElement.textContent = formatRupiah(additionalPrice);
        totalQuantityElement.textContent = quantity + " pcs";
        totalPriceElement.textContent = formatRupiah(totalPrice);
        estimatedTimeElement.textContent = estimatedDays + " hari";

        return {
            basePrice,
            additionalPrice,
            totalPrice,
            estimatedDays,
            quantity
        };
    }


    // 9. UPDATE ESTIMASI SAAT INPUT BERUBAH
    [clothingType, clothingModel, fabricType].forEach(function (element) {
        element.addEventListener("change", calculateEstimate);
    });

    orderQuantity.addEventListener("input", calculateEstimate);


    // 10. MENERIMA JENIS PAKAIAN DARI KATALOG
    const urlParams = new URLSearchParams(window.location.search);
    const selectedType = urlParams.get("jenis");

    if (selectedType && basePrices[selectedType]) {
        clothingType.value = selectedType;
    }

    calculateEstimate();


    // 11. PREVIEW GAMBAR REFERENSI
    if (designImage && imagePreview) {

        designImage.addEventListener("change", function () {

            const file = this.files[0];

            if (previewURL) {
                URL.revokeObjectURL(previewURL);
                previewURL = null;
            }

            imagePreview.innerHTML = "";

            if (!file) {
                imagePreview.textContent = "Preview gambar akan muncul di sini.";
                return;
            }

            if (!file.type.startsWith("image/")) {
                alert("File harus berupa gambar.");
                this.value = "";
                imagePreview.textContent = "Preview gambar akan muncul di sini.";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                alert("Ukuran gambar maksimal 5 MB.");
                this.value = "";
                imagePreview.textContent = "Preview gambar akan muncul di sini.";
                return;
            }

            previewURL = URL.createObjectURL(file);

            const image = document.createElement("img");
            image.src = previewURL;
            image.alt = "Preview desain pakaian";

            imagePreview.appendChild(image);
        });
    }


    // 12. SIMPAN PESANAN KE SUPABASE
    customForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = customForm.querySelector(".submit-order");

        if (!submitButton) return;

        // Pastikan koneksi Supabase tersedia
        if (typeof jahitinDB === "undefined") {
            alert("Koneksi database belum tersedia. Periksa file supabase.js.");
            return;
        }

        const estimate = calculateEstimate();

        if (!estimate) {
            event.preventDefault();

            validationMessage.textContent =
                "Silakan pilih jenis pakaian terlebih dahulu.";

            validationModal.classList.add("active");
            return;
        }

        if (!customForm.checkValidity()) {
            event.preventDefault();

            const invalidField = customForm.querySelector(":invalid");

            const label = invalidField
                ? customForm.querySelector(`label[for="${invalidField.id}"]`)
                : null;

            const fieldName = label
                ? label.textContent.replace("*", "").trim()
                : "";

            if (fieldName) {
                validationMessage.textContent =
                    "Mohon lengkapi bagian " + fieldName + " terlebih dahulu.";
            } else {
                validationMessage.textContent =
                    "Silakan lengkapi semua data pesanan yang wajib diisi.";
            }

            validationModal.classList.add("active");
            return;
        }

        const type = clothingType.value;
        const model = clothingModel.value;
        const fabric = fabricType.value;

        const orderData = {

            customer_name: document.getElementById("customerName").value.trim(),

            customer_phone: document.getElementById("customerPhone").value.trim(),

            clothing_type: type,
            clothing_model: model,
            fabric_type: fabric,

            fabric_color: document.getElementById("fabricColor").value.trim(),

            design_description: document.getElementById("designDescription").value.trim(),

            clothing_size: document.getElementById("clothingSize").value,

            measurement_notes: document.getElementById("measurement").value.trim() || null,

            // File gambar belum diunggah ke Supabase Storage
            reference_image_path: null,

            quantity: estimate.quantity,

            payment_method: document.getElementById("paymentMethod").value,

            base_price: estimate.basePrice,
            additional_price: estimate.additionalPrice,
            total_price: estimate.totalPrice,
            estimated_days: estimate.estimatedDays,

            status: "Menunggu Konfirmasi"
        };

        submitButton.disabled = true;
        submitButton.textContent = "Mengirim Pesanan...";

        try {

            const { error } = await jahitinDB
                .from("orders")
                .insert([orderData]);

            if (error) {
                throw error;
            }

           // TAMPILKAN NOTIFIKASI SUKSES
            const successModal = document.getElementById("successModal");

            document.getElementById("successTotal").textContent =
                formatRupiah(estimate.totalPrice);

            document.getElementById("successDays").textContent =
                estimate.estimatedDays + " hari";

            successModal.classList.add("active");

            customForm.reset();

            if (previewURL) {
                URL.revokeObjectURL(previewURL);
                previewURL = null;
            }

            if (imagePreview) {
                imagePreview.textContent = "Preview gambar akan muncul di sini.";
            }

            calculateEstimate();

        } catch (error) {

            console.error("Gagal menyimpan pesanan:", error);

            alert(
                "PESANAN GAGAL DISIMPAN!\n\n" +
                "Pesan kesalahan: " + error.message
            );

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Kirim Permintaan Pesanan →";
        }
    });
}


// 13. TOMBOL PESAN DARI KATALOG
const orderButton = document.getElementById("orderButton");

if (orderButton) {

    orderButton.addEventListener("click", function () {

        const selectedCategory = document
            .getElementById("detailCategory")
            .textContent
            .trim()
            .toLowerCase();

        const validCategories = [
            "batik", "kemeja", "dress", "kebaya", "jas"
        ];

        if (!validCategories.includes(selectedCategory)) return;

        // Tutup modal sebelum pindah halaman
        if (modal) {
            modal.classList.remove("active");
        }

        // Buka halaman layanan dengan jenis pakaian terpilih
        window.location.href = "layanan.html?jenis=" + selectedCategory;
    });
}


console.log("JAHITIN berhasil dijalankan!");
