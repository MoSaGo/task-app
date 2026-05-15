import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { getApiError, renderFieldError } from "@/utils/error";
import Layout from "@/components/Layout";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function Login() {
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<any>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await login({
        email,
        password,
        username: email,
      });

      navigate("/");
    } catch (error) {
      setErrors(getApiError(error));
    }
  };

  return (
    <Layout>
      <div className="flex text-xl font-semibold justify-center">
        <h1>Login</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {renderFieldError(errors, "username")}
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

        <p className="text-red-500 text-sm">
          {errors.detail?.[0]}
        </p>

        <Button type="submit">Login</Button>
      </form>
      <div style={{ marginTop: "1rem" }}>
        <span>Don't have an account? </span>
        <Link to="/register" className="text-sm text-gray-500 hover:underline underline-offset-4 font-medium">
          Create one
        </Link>
      </div>
    </Layout>
  );
}

