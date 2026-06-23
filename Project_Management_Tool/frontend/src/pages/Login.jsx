import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const res = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            navigate("/dashboard");

        } catch {

            alert("Login Failed");

        }
    };

    return (

        <div className="container">

            <div className="row vh-100 justify-content-center align-items-center">

                <div className="col-md-4">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Project Manager
                        </h2>

                        <input
                            className="form-control mb-3"
                            placeholder="Email"
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Password"
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                        <button
                            onClick={login}
                            className="btn btn-primary"
                        >
                            Login
                        </button>

                        <Link
                            to="/register"
                            className="mt-3 text-center"
                        >
                            Register
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;