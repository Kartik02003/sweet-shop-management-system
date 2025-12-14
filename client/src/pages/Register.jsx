import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/auth";

const Register = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register({ name, email, password });
            navigate("/login");
        } catch (err) {
            setError("Registration failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800 p-8 rounded-2xl w-96 shadow-lg"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">
                    Register
                </h2>

                {error && (
                    <p className="text-red-400 text-sm mb-4">{error}</p>
                )}

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full mb-4 px-4 py-2 rounded bg-slate-700 outline-none"
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mb-4 px-4 py-2 rounded bg-slate-700 outline-none"
                    required
                />

                {/* Password with eye */}
                <div className="relative mb-4">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded bg-slate-700 outline-none pr-10"
                        required
                    />

                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </span>
                </div>

                <button
                    type="submit"
                    className="w-full bg-pink-500 hover:bg-pink-600 py-2 rounded-lg font-semibold transition"
                >
                    Register
                </button>

                <p className="text-sm text-slate-400 mt-4 text-center">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-pink-400 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </motion.form>
        </div>
    );
};

export default Register;
