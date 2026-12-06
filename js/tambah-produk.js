
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("productForm");
    const imageInput = document.getElementById("productImage");
    const imagePreview = document.getElementById("imagePreview");
    const saveButton = document.getElementById("saveProductButton");
    const formMessage = document.getElementById("formMessage");

    let selectedImage = null;
    let previewUrl = null;

    // NOTIFIKASI
    function showMessage(message, type = "error") {

        formMessage.style.display = "block";
        formMessage.textContent = message;

        if (type === "success") {
            formMessage.style.background = "#E5F2E8";
            formMessage.style.color = "#287343";
            formMessage.style.border = "1px solid #B8DCC1";
        } else {
            formMessage.style.background = "#FCE8E6";
            formMessage.style.color = "#B3261E";
            formMessage.style.border = "1px solid #F2B8B5";
        }

        formMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // BERSIHKAN PREVIEW
    function clearPreview() {

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            previewUrl = null;
        }

        imagePreview.src = "";
        imagePreview.style.display = "none";
        selectedImage = null;
    }

    // CEK KONEKSI SUPABASE
    if (typeof jahitinDB === "undefined") {
        showMessage(
            "Koneksi Supabase belum tersedia. Periksa file supabase.js."
        );
        saveButton.disabled = true;
        return;
    }

    // PILIH FOTO
    imageInput.addEventListener("change", function () {

        const file = imageInput.files[0];

        if (!file) {
            clearPreview();
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            showMessage("Format gambar harus JPG, PNG, atau WEBP.");
            imageInput.value = "";
            clearPreview();
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showMessage("Ukuran gambar maksimal 5 MB.");
            imageInput.value = "";
            clearPreview();
            return;
        }

        selectedImage = file;

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        previewUrl = URL.createObjectURL(file);

        imagePreview.src = previewUrl;
        imagePreview.style.display = "block";

        formMessage.style.display = "none";
    });

    // SIMPAN PRODUK
    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!selectedImage) {
            showMessage("Silakan pilih foto produk terlebih dahulu.");
            return;
        }

        const name = document
            .getElementById("productName")
            .value.trim();

        const category = document
            .getElementById("productCategory")
            .value;

        const description = document
            .getElementById("productDescription")
            .value.trim();

        const priceInput = document
            .getElementById("productPrice").value;

        const price = Number(priceInput);

        const isActive = document
            .getElementById("productActive")
            .value === "true";

        if (
            !name ||
            !category ||
            priceInput === "" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            showMessage("Periksa kembali nama, kategori, dan harga produk.");
            return;
        }

        saveButton.disabled = true;
        saveButton.textContent = "Menyimpan...";

        let uploadedPath = null;
        let databaseSaved = false;

        try {

            // CEK SESSION LOGIN
            const {
                data: sessionData,
                error: sessionError
            } = await jahitinDB.auth.getSession();

            if (sessionError) {
                throw sessionError;
            }

            if (!sessionData.session) {
                throw new Error(
                    "Sesi login tidak ditemukan. Silakan login kembali."
                );
            }

            // BUAT NAMA FILE UNIK
            const extension = selectedImage.name
                .split(".")
                .pop()
                .toLowerCase();

            const filePath =
                `${crypto.randomUUID()}.${extension}`;

            // UPLOAD FOTO KE STORAGE
            const {
                error: uploadError
            } = await jahitinDB.storage
                .from("product-images")
                .upload(filePath, selectedImage, {
                    contentType: selectedImage.type,
                    upsert: false
                });

            if (uploadError) {
                throw new Error(
                    "Upload foto gagal: " + uploadError.message
                );
            }

            uploadedPath = filePath;

            // AMBIL URL FOTO
            const {
                data: imageData
            } = jahitinDB.storage
                .from("product-images")
                .getPublicUrl(filePath);

            if (!imageData || !imageData.publicUrl) {
                throw new Error("URL foto produk gagal dibuat.");
            }

            // SIAPKAN DATA PRODUK
            const productData = {
                name: name,
                category: category,
                description: description,
                price: price,
                image_url: imageData.publicUrl,
                image_path: filePath,
                is_active: isActive
            };

            // SIMPAN KE DATABASE
            const {
                error: insertError
            } = await jahitinDB
                .from("products")
                .insert([productData]);

            if (insertError) {
                throw new Error(
                    "Penyimpanan database gagal: " +
                    insertError.message
                );
            }

            databaseSaved = true;

            // TAMPILKAN NOTIFIKASI BERHASIL
            showMessage(
                "✓ Berhasil! Produk " + name +
                " sudah ditambahkan ke katalog JAHITIN.",
                "success"
            );

            // RESET FORM
            form.reset();
            clearPreview();

        } catch (error) {

            console.error("Gagal menambahkan produk:", error);

            // HAPUS FOTO JIKA DATABASE GAGAL
            if (uploadedPath && !databaseSaved) {

                const {
                    error: removeError
                } = await jahitinDB.storage
                    .from("product-images")
                    .remove([uploadedPath]);

                if (removeError) {
                    console.error(
                        "Gagal menghapus foto sementara:",
                        removeError
                    );
                }
            }

            showMessage(
                "✕ Gagal menambahkan produk: " +
                (error.message || "Terjadi kesalahan."),
                "error"
            );

        } finally {

            saveButton.disabled = false;
            saveButton.textContent = "Simpan Produk";

        }

    });

});
