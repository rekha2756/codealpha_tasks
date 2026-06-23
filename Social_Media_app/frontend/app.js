const API = "http://localhost:5000/api";

/* =========================
   REGISTER
========================= */

async function register() {

    const data = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    try {

        const res = await fetch(
            `${API}/auth/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await res.json();

        alert(result.message);

        window.location = "login.html";

    } catch (error) {

        console.error(error);
        alert("Registration failed");

    }
}

/* =========================
   LOGIN
========================= */

async function login() {

    try {

        const res = await fetch(
            `${API}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: document.getElementById("email").value,
                    password: document.getElementById("password").value
                })
            }
        );

        const data = await res.json();

        if (!data.token) {
            alert(data.message || "Login Failed");
            return;
        }

        localStorage.setItem("token", data.token);

        window.location = "index.html";

    } catch (error) {

        console.error(error);
        alert("Login Failed");

    }
}

/* =========================
   CREATE POST
========================= */

async function createPost() {

    const content =
        document.getElementById("content").value;

    if (!content.trim()) {
        alert("Please enter some content");
        return;
    }

    try {

        const res = await fetch(
            `${API}/posts`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization:
                        localStorage.getItem("token")
                },
                body: JSON.stringify({
                    content
                })
            }
        );

        const data = await res.json();

        alert(data.message);

        document.getElementById("content").value = "";

        loadPosts();

    } catch (error) {

        console.error(error);

    }
}

/* =========================
   LOAD POSTS
========================= */

async function loadPosts() {

    try {

        const res = await fetch(`${API}/posts`);

        const posts = await res.json();

        let html = "";

        posts.forEach(post => {

            html += `

            <div class="card shadow-sm post-card">

                <div class="card-body">

                    <div class="d-flex align-items-center">

                        <div class="avatar">
                            ${post.username.charAt(0).toUpperCase()}
                        </div>

                        <div class="ms-3">

                            <h6 class="mb-0">
                                ${post.username}
                            </h6>

                            <small class="text-muted">
                                ${new Date(
                                    post.created_at
                                ).toLocaleString()}
                            </small>

                        </div>

                    </div>

                    <hr>

                    <p class="fs-5">
                        ${post.content}
                    </p>

                    <div class="mt-3">

                        <button
                            class="btn btn-outline-danger btn-sm action-btn me-2"
                            onclick="likePost(${post.id})"
                        >
                            ❤️ Like
                        </button>

                        <button
                            class="btn btn-outline-primary btn-sm action-btn"
                        >
                            💬 Comment
                        </button>

                    </div>

                </div>

            </div>

            `;
        });

        const postContainer =
            document.getElementById("posts");

        if (postContainer) {
            postContainer.innerHTML = html;
        }

    } catch (error) {

        console.error(error);

    }
}

/* =========================
   LIKE POST
========================= */

async function likePost(postId) {

    try {

        const res = await fetch(
            `${API}/likes/${postId}`,
            {
                method: "POST",
                headers: {
                    Authorization:
                        localStorage.getItem("token")
                }
            }
        );

        const data = await res.json();

        alert(data.message);

    } catch (error) {

        console.error(error);

    }
}

/* =========================
   PROFILE
========================= */

async function loadProfile() {

    try {

        const res = await fetch(
            `${API}/users/profile`,
            {
                headers: {
                    Authorization:
                        localStorage.getItem("token")
                }
            }
        );

        const user = await res.json();

        if (document.getElementById("username")) {

            document.getElementById("username").innerText =
                user.username;

            document.getElementById("bio").value =
                user.bio || "";

            document.getElementById("avatar").innerText =
                user.username.charAt(0).toUpperCase();
        }

    } catch (error) {

        console.error(error);

    }
}

/* =========================
   UPDATE BIO
========================= */

async function updateBio() {

    try {

        const res = await fetch(
            `${API}/users/profile`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization:
                        localStorage.getItem("token")
                },
                body: JSON.stringify({
                    bio:
                        document.getElementById("bio").value
                })
            }
        );

        const data = await res.json();

        alert(data.message);

    } catch (error) {

        console.error(error);

    }
}

/* =========================
   LOGOUT
========================= */

function logout() {

    localStorage.removeItem("token");

    window.location = "login.html";
}

/* =========================
   AUTO LOAD
========================= */

if (document.getElementById("posts")) {
    loadPosts();
}

if (document.getElementById("avatar")) {
    loadProfile();
}