function Navbar() {

    const logout = () => {

        localStorage.removeItem("token");

        window.location = "/";
    };

    return (

        <nav className="navbar custom-navbar">

            <div className="container">

                <h3 className="text-white fw-bold m-0">
                    ProjectFlow
                </h3>

                <button
                    className="btn btn-light"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;