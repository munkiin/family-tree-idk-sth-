"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignUp() {
  const router = useRouter();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleValue = (event: ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const signup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!values.name || !values.email || !values.password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(typeof data === "string" ? data : data.message || "Signup failed");
        return;
      }

      if (typeof data === "string") {
        window.localStorage.setItem("token", data);
        router.push("/tree");
      } else if (data.token) {
        window.localStorage.setItem("token", data.token);
        router.push("/tree");
      } else {
        router.push("/login");
      }
    } catch {
      setError("Could not reach the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
      <form
        onSubmit={signup}
        className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-sm border space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Sign Up</h1>

        <Input
          placeholder="Name"
          type="text"
          name="name"
          value={values.name}
          onChange={handleValue}
        />
        <Input
          placeholder="Email"
          type="email"
          name="email"
          value={values.email}
          onChange={handleValue}
        />
        <Input
          placeholder="Password"
          type="password"
          name="password"
          value={values.password}
          onChange={handleValue}
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Signing up..." : "Sign Up"}
        </Button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="text-slate-900 font-medium underline">
            Log In
          </Link>
        </p>
      </form>
    </main>
  );
}