import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Register() {

    const navigate = useNavigate();

    const [username,setUsername]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const register = async()=>{

        await api.post(
            "/auth/register",
            {
                username,
                email,
                password
            }
        );

        alert("Registered");

        navigate("/");
    };

    return(

        <div className="container">

            <div className="row vh-100 justify-content-center align-items-center">

                <div className="col-md-4">

                    <div className="card p-4 shadow">

                        <h2 className="text-center mb-4">
                            Register
                        </h2>

                        <input
                            className="form-control mb-3"
                            placeholder="Username"
                            onChange={(e)=>
                                setUsername(e.target.value)
                            }
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Email"
                            onChange={(e)=>
                                setEmail(e.target.value)
                            }
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Password"
                            onChange={(e)=>
                                setPassword(e.target.value)
                            }
                        />

                        <button
                            className="btn btn-success"
                            onClick={register}
                        >
                            Register
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Register;