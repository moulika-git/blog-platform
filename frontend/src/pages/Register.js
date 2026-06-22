import { useState } from "react";
import API from "../services/api";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            alert(response.data.message);

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {

            alert("Registration Failed");

        }

    };

    return (

        <div style={{ width: "400px", margin: "50px auto" }}>

            <h2>User Registration</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <button
                    type="submit"
                    style={{ width: "100%", padding: "10px" }}
                >
                    Register
                </button>

            </form>

        </div>

    );

}

export default Register;