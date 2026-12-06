
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Memeriksa...";
    loginMessage.textContent = "";

    try {
        // Login melalui Supabase Auth
        const { data, error } = await jahitinDB.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) throw error;

        // Periksa role akun
        const { data: profile, error: profileError } =
            await jahitinDB
                .from("profiles")
                .select("full_name, role")
                .eq("id", data.user.id)
                .single();

        if (profileError || !profile) {
            await jahitinDB.auth.signOut();
            throw new Error("Profil akun tidak ditemukan.");
        }

        if (!["owner", "admin"].includes(profile.role)) {
            await jahitinDB.auth.signOut();
            throw new Error("Akun tidak memiliki akses admin.");
        }

        // Simpan nama dan role untuk tampilan dashboard
        sessionStorage.setItem("adminName", profile.full_name);
        sessionStorage.setItem("adminRole", profile.role);

        // Masuk dashboard
        window.location.href = "dashboard.html";

    } catch (error) {
        loginMessage.style.color = "#C0392B";
        loginMessage.textContent = error.message;

        loginButton.disabled = false;
        loginButton.textContent = "Login Dashboard";
    }
});
