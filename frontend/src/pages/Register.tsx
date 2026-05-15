import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "@/api/auth";
import { getApiError, renderFieldError } from "@/utils/error";
import Layout from "@/components/Layout";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function Register() {
    const navigate = useNavigate();

    const [first_name, setFirst_name] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password_confirmation, setPassword_confirmation] = useState("");
    const [errors, setErrors] = useState<any>({});

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await register({
                first_name,
                email,
                username: email,
                password,
                password_confirmation,
            });

            navigate("/login");
        } catch (error) {
            setErrors(getApiError(error));
        }
    };

    return (
        <Layout>
            <div className="flex text-xl font-semibold justify-center">
                <h1>Register</h1>
            </div>

            <form onSubmit={handleSubmit}>
                <div>
                    <Input
                        label="Name"
                        type="text"
                        value={first_name}
                        onChange={(e) => setFirst_name(e.target.value)}
                    />
                    {renderFieldError(errors, "first_name")}
                </div>
                <div>
                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {renderFieldError(errors, "email")}
                </div>

                <div>
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {renderFieldError(errors, "password")}
                </div>

                <div>
                    <Input
                        label="Confirm Password"
                        type="password"
                        value={password_confirmation}
                        onChange={(e) => setPassword_confirmation(e.target.value)}
                    />
                    {renderFieldError(errors, "password_confirmation")}
                </div>

                <p className="text-red-500 text-sm">
                    {errors.detail?.[0]}
                </p>
                
                <Button type="submit">Register</Button>
            </form>
            <div>
                <Link to="/login" className="text-sm text-gray-500 hover:underline underline-offset-4 font-medium">
                    Already have an account?
                </Link>
            </div>
        </Layout>
    );
}
