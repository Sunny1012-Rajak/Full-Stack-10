
import { useState } from "react";

const Register = () => {

    const [username, setusername] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [confirmpassword, setconfirmpassword] = useState("");

    const handlesubmit = (e) => {
        e.preventDefault();

        if (password !== confirmpassword) {
            alert("Password does not match!");
            return;
        }

        const registerdata = {
            username: username,
            email: email,
            password: password
        };

        console.log("Registration successful:", registerdata);

        alert("Registration Successful!");
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="w-full max-w-md bg-purple-200 p-6 rounded-lg shadow-lg">

                <h1 className="text-2xl font-bold text-center mb-5">
                    Register
                </h1>

                <form onSubmit={handlesubmit}>

                    <div className="flex flex-col gap-4">

                        <input
                            type="text"
                            name="username"
                            value={username}
                            onChange={(e) => setusername(e.target.value)}
                            placeholder="Enter name"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            placeholder="Enter email"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            placeholder="Enter password"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <input
                            type="password"
                            name="confirmpassword"
                            value={confirmpassword}
                            onChange={(e) => setconfirmpassword(e.target.value)}
                            placeholder="Confirm password"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <button
                            type="submit"
                            className="bg-purple-950 text-white p-3 rounded hover:bg-purple-500"
                        >
                            Register
                        </button>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
