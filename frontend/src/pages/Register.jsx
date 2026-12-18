import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/auth/register", form);

            alert("Registration successful!");
            navigate("/login");

        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                <input
                    placeholder="Full Name"
                    required
                    value={form.name}
                    onChange={e =>
                        setForm({...form, name: e.target.value})
                    }
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={form.email}
                    onChange={e =>
                        setForm({...form, email: e.target.value})
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    minLength="8"
                    required
                    value={form.password}
                    onChange={e =>
                        setForm({...form, password: e.target.value})
                    }
                />

                <button type="submit">Register</button>

                <p>
                    Already registered?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Register;