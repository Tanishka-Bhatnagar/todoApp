import { useState } from "react";
import axios from "axios";

function Login() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        const ip_data={
            name,email,password
        }
        // console.log(ip_data);
        try{
            const response = await axios.post('http://localhost:3000/api/auth', ip_data);
            // const data = await response.json();
            console.log(response.data);
        }
        catch(err){
            console.log("ERROR : ",error.response?.data);
        }
    };
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

            <form onSubmit={handleLogin} className="w-full max-w-md space-y-6 rounded-2xl bg-white p-8 shadow-lg">

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
                    <p className="mt-2 text-sm text-gray-600">Please enter your details to sign in</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                            required
                        />
                    </div>
                </div>

                {/* Action Button */}
                <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition duration-200 cursor-pointer"
                >
                    Sign In
                </button>
            </form>
        </div>
    );
}
export default Login;