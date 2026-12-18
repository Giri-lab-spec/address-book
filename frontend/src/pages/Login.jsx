import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/login", form);

            localStorage.setItem("token", response.data.token);

            navigate("/dashboard");

        } catch (error) {
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                <h2>Address Book Login</h2>

                <input
                    type="email"
                    placeholder="Email Address"
                    required
                    onChange={e =>
                        setForm({...form, email: e.target.value})
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    required
                    onChange={e =>
                        setForm({...form, password: e.target.value})
                    }
                />

                <button type="submit">Login</button>

                <p>
                    New user?
                    <Link to="/register"> Register</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;