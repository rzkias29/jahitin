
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
        price: "Rp170.000",
        material: "Katun Batik",
        color: "Cokelat dan kombinasi motif",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "KEMEJA",
        name: "Kemeja Formal Putih",
        description: "Kemeja putih dengan desain bersih dan potongan rapi. Pilihan tepat untuk bekerja, acara resmi, maupun kebutuhan seragam.",
        price: "Rp170.000",
        material: "Katun / Oxford",
        color: "Putih",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "DRESS",
        name: "Elegant Blue Long Dress",
        description: "Dress panjang bernuansa biru dengan tampilan feminin dan anggun. Pilihan menarik untuk pesta, acara formal, dan momen spesial.",
        price: "Rp200.000",
        material: "Satin / Ceruty",
        color: "Biru",
        size: "S, M, L, XL, Custom"
    },
    {
        category: "KEBAYA",
        name: "Kebaya Modern Green",
        description: "Kebaya bernuansa hijau dengan kesan natural dan elegan. Cocok untuk wisuda, acara adat, pesta, dan berbagai acara istimewa.",
        price: "Rp350.000",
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
    kebaya: 350000,
    batik: 170000,
    kemeja: 170000,
    dress: 200000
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

        if (
            !clothingType ||
            !fabricType ||
            !orderQuantity ||
            !basePriceElement ||
            !additionalPriceElement ||
            !totalQuantityElement ||
            !totalPriceElement ||
            !estimatedTimeElement
        ) {
        console.error("Ada elemen estimasi pesanan yang tidak ditemukan.");
        return null;
        }

        const type = clothingType.value;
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

            updateOrderSummary();
            return null;
        }

        const basePrice = basePrices[type];
        const fabricPrice = fabricPrices[fabric] || 0;

        const additionalPrice = fabricPrice;
        const totalPrice = (basePrice + additionalPrice) * quantity;

        const estimatedDays = baseDays[type] * quantity;

        basePriceElement.textContent = formatRupiah(basePrice);
        additionalPriceElement.textContent = formatRupiah(additionalPrice);
        totalQuantityElement.textContent = quantity + " pcs";
        totalPriceElement.textContent = formatRupiah(totalPrice);
        estimatedTimeElement.textContent = estimatedDays + " hari";

        updateOrderSummary();

        return {
            basePrice,
            additionalPrice,
            totalPrice,
            estimatedDays,
            quantity
        };
    }

    // UPDATE ORDER SUMMARY
    function updateOrderSummary() {

        function value(id) {
            return document.getElementById(id)?.value.trim() || "-";
        }

        function selectedText(id) {
            const element = document.getElementById(id);

            if (!element || !element.value) return "-";

            return element.options[element.selectedIndex].text;
        }

        // Ambil jumlah pesanan
        const quantity = Math.max(
            1,
            Math.min(
                100,
                parseInt(document.getElementById("orderQuantity")?.value) || 1
            )
        );

        document.getElementById("summaryName").textContent =
            value("customerName");

        document.getElementById("summaryPhone").textContent =
            value("customerPhone");

        document.getElementById("summaryAddress").textContent =
            value("customerAddress");

        document.getElementById("summaryEmail").textContent =
            value("customerEmail");

        document.getElementById("summaryType").textContent =
            selectedText("clothingType");

        document.getElementById("summaryFabric").textContent =
            selectedText("fabricType");

        document.getElementById("summarySize").textContent =
            selectedText("clothingSize");

        document.getElementById("summaryPayment").textContent =
            selectedText("paymentMethod");

        // Tampilkan jumlah pesanan
        document.getElementById("totalQuantity").textContent =
            quantity + " pcs";
    }

    customForm.querySelectorAll("input, select, textarea").forEach(element => {
        element.addEventListener("input", updateOrderSummary);
        element.addEventListener("change", updateOrderSummary);
    });

    updateOrderSummary();


    // 9. UPDATE ESTIMASI SAAT INPUT BERUBAH
    [clothingType, fabricType].forEach(function (element) {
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

        if (!submitButton) {
            console.error("Tombol submit .submit-order tidak ditemukan.");
            alert("Tombol kirim pesanan tidak ditemukan.");
            return;
        }

        // Periksa koneksi Supabase
        if (
            typeof jahitinDB === "undefined" ||
            !jahitinDB
        ) {
            alert("Koneksi database belum tersedia. Periksa supabase.js.");
            return;
        }

        // Periksa validasi form
        if (!customForm.checkValidity()) {
            const invalidField = customForm.querySelector(":invalid");
            const label = invalidField
                ? customForm.querySelector(`label[for="${invalidField.id}"]`)
                : null;

            const fieldName = label
                ? label.textContent.replace("*", "").trim()
                : "semua data wajib";

            if (validationMessage && validationModal) {
                validationMessage.textContent =
                    "Mohon lengkapi " + fieldName + " terlebih dahulu.";
                validationModal.classList.add("active");
            } else {
                alert("Mohon lengkapi " + fieldName + " terlebih dahulu.");
            }
            return;
        }

        // Periksa jenis pakaian dan estimasi
        const estimate = calculateEstimate();

        if (!estimate) {
            if (validationMessage && validationModal) {
                validationMessage.textContent =
                    "Silakan pilih jenis pakaian terlebih dahulu.";
                validationModal.classList.add("active");
            } else {
                alert("Silakan pilih jenis pakaian terlebih dahulu.");
            }
            return;
        }

        // Ambil elemen HTML dengan aman
        function getFieldValue(id) {
            const element = customForm.querySelector(`#${id}`);

            if (!element) {
                throw new Error(
                    `Elemen dengan ID "${id}" tidak ditemukan di dalam form.`
                );
            }

            return element.value.trim();
        }

        // Cegah klik berulang
        submitButton.disabled = true;
        submitButton.textContent = "Mengirim Pesanan...";

        try {
            
            const orderData = {
                customer_name: getFieldValue("customerName"),
                customer_phone: getFieldValue("customerPhone"),
                customer_address: getFieldValue("customerAddress"),
                customer_email: getFieldValue("customerEmail"),

                clothing_type: clothingType.value,
                clothing_model: "standard",
                fabric_type: fabricType.value,

                fabric_color: null,
                design_description: getFieldValue("designDescription"),
                clothing_size: getFieldValue("clothingSize"),
                measurement_notes: getFieldValue("measurement") || null,

                reference_image_path: null,
                quantity: estimate.quantity,
                payment_method: getFieldValue("paymentMethod"),

                base_price: estimate.basePrice,
                additional_price: estimate.additionalPrice,
                total_price: estimate.totalPrice,
                estimated_days: estimate.estimatedDays,

                status: "Menunggu Konfirmasi"
            };

            console.log("Data pesanan yang akan dikirim:", orderData);

            // Simpan ke Supabase
            const { error } = await jahitinDB
                .from("orders")
                .insert([orderData]);

            if (error) {
                throw error;
            }

            // Tampilkan notifikasi berhasil
            const successModal = document.getElementById("successModal");
            const successTotal = document.getElementById("successTotal");
            const successDays = document.getElementById("successDays");

            if (successModal && successTotal && successDays) {
                successTotal.textContent =
                    formatRupiah(estimate.totalPrice);

                successDays.textContent =
                    estimate.estimatedDays + " hari";

                successModal.classList.add("active");
            } else {
                alert("Pesanan berhasil disimpan!");
            }

            // Reset form setelah berhasil disimpan
            customForm.reset();

            if (previewURL) {
                URL.revokeObjectURL(previewURL);
                previewURL = null;
            }

            if (imagePreview) {
                imagePreview.textContent =
                    "Preview gambar akan muncul di sini.";
            }

            updateOrderSummary();
            calculateEstimate();

            console.log("Pesanan berhasil disimpan ke Supabase!");

        } catch (error) {
            console.error("Gagal menyimpan pesanan:", error);

            alert(
                "PESANAN GAGAL DISIMPAN!\n\n" +
                "Penyebab: " + error.message
            );

        } finally {
            submitButton.disabled = false;
            submitButton.textContent =
                "Kirim Permintaan Pesanan →";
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
