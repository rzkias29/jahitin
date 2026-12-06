
const adminIdentity = document.getElementById("adminIdentity");
const ordersTable = document.getElementById("ordersTable");
const orderMessage = document.getElementById("orderMessage");
const searchOrder = document.getElementById("searchOrder");


// CUSTOM MODAL
const customModal = document.getElementById("customModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalCancel = document.getElementById("modalCancel");
const modalConfirm = document.getElementById("modalConfirm");

function showModal({
    title,
    message,
    icon = "!",
    confirmText = "Mengerti",
    cancelText = "Batal",
    showCancel = false
}) {
    return new Promise((resolve) => {
        const customModal = document.getElementById("customModal");
        const modalIcon = document.getElementById("modalIcon");
        const modalTitle = document.getElementById("modalTitle");
        const modalMessage = document.getElementById("modalMessage");
        const modalCancel = document.getElementById("modalCancel");
        const modalConfirm = document.getElementById("modalConfirm");

        if (!customModal || !modalIcon || !modalTitle ||
            !modalMessage || !modalCancel || !modalConfirm) {
            console.error("Elemen modal tidak ditemukan!");
            resolve(false);
            return;
        }

        modalIcon.textContent = icon;
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modalConfirm.textContent = confirmText;
        modalCancel.textContent = cancelText;
        modalCancel.style.display = showCancel ? "block" : "none";

        customModal.classList.add("show");

        function finish(result) {
            customModal.classList.remove("show");

            modalConfirm.removeEventListener("click", confirmAction);
            modalCancel.removeEventListener("click", cancelAction);

            resolve(result);
        }

        function confirmAction() {
            finish(true);
        }

        function cancelAction() {
            finish(false);
        }

        modalConfirm.addEventListener("click", confirmAction);
        modalCancel.addEventListener("click", cancelAction);
    });
}


let allOrders = [];
let currentProfile = null;

// Mengamankan teks sebelum ditampilkan ke HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Format Rupiah
function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(value) || 0);
}

// Format tanggal
function formatDate(value) {
    if (!value) return "-";

    return new Date(value).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

// Format nomor WhatsApp Indonesia
function whatsappNumber(phone) {
    let number = String(phone || "").replace(/\D/g, "");

    if (number.startsWith("0")) {
        number = "62" + number.slice(1);
    } else if (number.startsWith("8")) {
        number = "62" + number;
    }

    return number;
}

// Memeriksa login dan role
async function checkAdminAccess() {
    const { data: { user }, error } =
        await jahitinDB.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return false;
    }

    const { data: profile, error: profileError } =
        await jahitinDB
            .from("profiles")
            .select("full_name, role")
            .eq("id", user.id)
            .single();

    if (
        profileError ||
        !profile ||
        !["owner", "admin"].includes(profile.role)
    ) {
        await jahitinDB.auth.signOut();
        window.location.href = "login.html";
        return false;
    }

    currentProfile = profile;

    adminIdentity.textContent =
        profile.full_name + " (" + profile.role.toUpperCase() + ")";

    return true;
}

// Mengambil pesanan dari Supabase
async function loadOrders() {
    orderMessage.textContent = "Memuat data pesanan...";
    ordersTable.innerHTML = "";

    const { data, error } = await jahitinDB
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        orderMessage.textContent =
            "Gagal memuat pesanan: " + error.message;
        return;
    }

    allOrders = data || [];

    updateSummary();
    renderOrders(allOrders);

    orderMessage.textContent = allOrders.length
        ? "Menampilkan " + allOrders.length + " pesanan."
        : "Belum ada pesanan pelanggan.";
}

// Menghitung ringkasan pesanan
function updateSummary() {
    document.getElementById("totalOrders").textContent =
        allOrders.length;

    document.getElementById("waitingOrders").textContent =
        allOrders.filter(order =>
            ["Menunggu Konfirmasi", "Menunggu Persetujuan Admin"]
                .includes(order.status)
        ).length;

    document.getElementById("completedOrders").textContent =
        allOrders.filter(order =>
            order.status === "Selesai"
        ).length;
}

// Menampilkan daftar pesanan

function renderOrders(orders) {
    ordersTable.innerHTML = "";

    orders.forEach(order => {
        const row = document.createElement("tr");

        const phone = whatsappNumber(order.customer_phone);

        const whatsappMessage =
            "Halo " + (order.customer_name || "") +
            ", kami dari JAHITIN ingin menghubungi Anda mengenai pesanan pakaian Anda.";

        const whatsappLink = phone
            ? "https://wa.me/" + phone +
              "?text=" + encodeURIComponent(whatsappMessage)
            : "";

        const detailHTML = `
            <details>
                <summary class="detail-button">Lihat Detail</summary>

                <div class="order-detail">
                    <strong>Identitas Pelanggan</strong><br>
                    Nama: ${escapeHTML(order.customer_name)}<br>
                    No. HP: ${escapeHTML(order.customer_phone)}<br>
                    Email: ${escapeHTML(order.customer_email)}<br>
                    Alamat: ${escapeHTML(order.customer_address)}<br><br>

                    <strong>Detail Pakaian</strong><br>
                    Jenis: ${escapeHTML(order.clothing_type)}<br>
                    Model: ${escapeHTML(order.clothing_model)}<br>
                    Bahan: ${escapeHTML(order.fabric_type)}<br>
                    Ukuran: ${escapeHTML(order.clothing_size)}<br>
                    Jumlah: ${escapeHTML(order.quantity)}<br>
                    Deskripsi: ${escapeHTML(order.design_description)}<br>
                    Catatan ukuran: ${escapeHTML(order.measurement_notes)}<br><br>

                    <strong>Pembayaran</strong><br>
                    Metode: ${escapeHTML(order.payment_method)}<br>
                    Total: ${formatRupiah(order.total_price)}<br>
                    Estimasi: ${escapeHTML(order.estimated_days)} hari
                    <br><br>

                    ${whatsappLink ? `
                        <a class="whatsapp-button"
                           href="${whatsappLink}"
                           target="_blank"
                           rel="noopener noreferrer">
                           Hubungi via WhatsApp
                        </a>
                    ` : "Nomor WhatsApp tidak tersedia."}
                </div>
            </details>
        `;

        // Pilihan status berdasarkan role
        const allowedStatuses = currentProfile.role === "owner"
            ? [
                "Menunggu Konfirmasi",
                "Menunggu Persetujuan Admin",
                "Disetujui",
                "Sedang Dikerjakan",
                "Selesai",
                "Ditolak"
            ]
            : [
                "Disetujui",
                "Sedang Dikerjakan",
                "Selesai"
            ];

        const statusOptions = allowedStatuses.map(status => `
            <option value="${escapeHTML(status)}"
                ${order.status === status ? "selected" : ""}>
                ${escapeHTML(status)}
            </option>
        `).join("");

        const actionHTML = `
            <select class="action-select"
                id="status-${escapeHTML(order.id)}">
                ${statusOptions}
            </select>

            <button type="button"
                class="update-status-button"
                data-id="${escapeHTML(order.id)}">
                Simpan Status
            </button>

            <button type="button"
                class="delete-order-button"
                data-id="${escapeHTML(order.id)}">
                Hapus Pesanan
            </button>
        `;

        row.innerHTML = `
            <td>${escapeHTML(order.customer_name)}</td>
            <td>${escapeHTML(order.clothing_type)}</td>
            <td>${formatDate(order.created_at)}</td>
            <td>${formatRupiah(order.total_price)}</td>
            <td>${escapeHTML(order.status)}</td>
            <td>${detailHTML}</td>
            <td>${actionHTML}</td>
        `;

        ordersTable.appendChild(row);
    });

    // Event tombol ubah status
    document.querySelectorAll(".update-status-button")
        .forEach(button => {
            button.addEventListener("click", () => {
                updateOrderStatus(button.dataset.id);
            });
        });

    // Event tombol hapus
    document.querySelectorAll(".delete-order-button")
        .forEach(button => {
            button.addEventListener("click", () => {
                deleteOrder(button.dataset.id);
            });
        });
}

// Fungsi mengubah status melalui RPC Supabase

async function updateOrderStatus(orderId) {
    const select = document.getElementById("status-" + orderId);

    if (!select) {
        console.error("Pilihan status tidak ditemukan:", orderId);
        return;
    }

    const newStatus = select.value;

    const confirmed = await showModal({
        title: "Ubah Status Pesanan?",
        message: "Status pesanan akan diubah menjadi " + newStatus + ".",
        icon: "?",
        confirmText: "Ya, Simpan",
        cancelText: "Batal",
        showCancel: true
    });

    if (!confirmed) return;

    const { error } = await jahitinDB.rpc("update_order_status", {
        p_order_id: String(orderId),
        p_status: newStatus
    });

    if (error) {
        console.error(error);
        await showModal({
            title: "Gagal Mengubah Status",
            message: error.message,
            icon: "×"
        });
        return;
    }

    await loadOrders();

    await showModal({
        title: "Status Diperbarui",
        message: "Status pesanan berhasil diperbarui menjadi " + newStatus + ".",
        icon: "✓"
    });
}


async function deleteOrder(orderId) {
    const confirmed = await showModal({
        title: "Hapus Pesanan?",
        message: "Pesanan yang dihapus tidak dapat dikembalikan. Apakah kamu yakin?",
        icon: "!",
        confirmText: "Ya, Hapus",
        cancelText: "Batal",
        showCancel: true
    });

    if (!confirmed) return;

    const { error } = await jahitinDB
        .from("orders")
        .delete()
        .eq("id", orderId);

    if (error) {
        console.error(error);
        await showModal({
            title: "Gagal Menghapus",
            message: error.message,
            icon: "×"
        });
        return;
    }

    await loadOrders();

    await showModal({
        title: "Pesanan Dihapus",
        message: "Data pesanan berhasil dihapus dari sistem JAHITIN.",
        icon: "✓"
    });
}


// Fungsi menghapus pesanan

async function deleteOrder(orderId) {
    const confirmed = await showModal({
        title: "Hapus Pesanan?",
        message: "Pesanan yang dihapus tidak dapat dikembalikan. Apakah kamu yakin ingin melanjutkan?",
        icon: "!",
        confirmText: "Ya, Hapus",
        cancelText: "Batal",
        showCancel: true
    });

    if (!confirmed) return;

    const { error } = await jahitinDB
        .from("orders")
        .delete()
        .eq("id", orderId);

    if (error) {
        await showModal({
            title: "Gagal Menghapus",
            message: error.message,
            icon: "×"
        });
        return;
    }

    await loadOrders();

    await showModal({
        title: "Pesanan Dihapus",
        message: "Data pesanan berhasil dihapus dari sistem JAHITIN.",
        icon: "✓"
    });
}



// Pencarian nama pelanggan
searchOrder.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const filteredOrders = allOrders.filter(order =>
        String(order.customer_name || "")
            .toLowerCase()
            .includes(keyword)
    );

    renderOrders(filteredOrders);
});

// Tombol refresh
document.getElementById("refreshOrders")
    .addEventListener("click", loadOrders);

// Logout
document.getElementById("logoutButton")
    .addEventListener("click", async function () {
        await jahitinDB.auth.signOut();
        window.location.href = "login.html";
    });

// Jalankan dashboard
async function initializeDashboard() {
    const accessGranted = await checkAdminAccess();

    if (accessGranted) {
        await loadOrders();
    }
}

initializeDashboard();
