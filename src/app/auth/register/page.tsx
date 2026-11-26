"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type PasswordStrength = {
  label: "Weak" | "Medium" | "Strong";
  color: string;
  bars: number;
};

function getPasswordStrength(password: string): PasswordStrength | null {
  if (!password) return null;
  if (password.length < 6) {
    return { label: "Weak", color: "bg-red-500", bars: 1 };
  }
  if (password.length < 10) {
    return { label: "Medium", color: "bg-yellow-500", bars: 2 };
  }
  return { label: "Strong", color: "bg-green-500", bars: 3 };
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const strength = getPasswordStrength(formData.password);
  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const isFormValid =
    formData.name.trim().length > 0 &&
    isEmailValid &&
    formData.password.length > 0 &&
    passwordsMatch &&
    acceptedTerms;

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrorMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isFormValid) {
      setErrorMessage(
        "Lengkapi semua data, pastikan password cocok, dan setujui syarat & ketentuan.",
      );
      return;
    }

    // Jangan mencatat kata sandi ke console.
    console.info("Registrasi berhasil", {
      name: formData.name,
      email: formData.email,
    });
    router.push("/auth/login");
  }

  return (
    <main className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-y-auto bg-gradient-to-br from-blue-100 via-white to-blue-50 px-4 py-8 font-sans">
      <section className="relative my-auto w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-6 shadow-xl shadow-blue-900/10 backdrop-blur-sm sm:p-8">
        <Link
          href="/auth/login"
          className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-blue-700 sm:left-8 sm:top-8"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to Login
        </Link>

        <div className="mb-6 mt-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/25">
            <UserRound aria-hidden="true" size={30} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Create Account
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Join us today! It takes only a few steps.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-gray-700"
              htmlFor="name"
            >
              Name
            </label>
            <div className="relative">
              <UserRound
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />
              <input
                autoComplete="name"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                id="name"
                name="name"
                onChange={handleInputChange}
                placeholder="Your Full Name"
                required
                value={formData.name}
              />
            </div>
          </div>

          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-gray-700"
              htmlFor="email"
            >
              Email
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />
              <input
                autoComplete="email"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                id="email"
                name="email"
                onChange={handleInputChange}
                placeholder="Your Email Address"
                required
                type="email"
                value={formData.email}
              />
            </div>
          </div>

          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-gray-700"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <LockKeyhole
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />
              <input
                autoComplete="new-password"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-3 pl-10 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                id="password"
                name="password"
                onChange={handleInputChange}
                placeholder="Your Password"
                required
                type={showPassword ? "text" : "password"}
                value={formData.password}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" size={17} />
                ) : (
                  <Eye aria-hidden="true" size={17} />
                )}
              </button>
            </div>
            {strength && (
              <div className="mt-2" aria-live="polite">
                <div className="flex gap-1">
                  {[0, 1, 2].map((bar) => (
                    <span
                      className={`h-1 flex-1 rounded-full ${
                        bar < strength.bars ? strength.color : "bg-gray-200"
                      }`}
                      key={bar}
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Password strength:{" "}
                  <span
                    className={
                      strength.label === "Strong"
                        ? "font-semibold text-green-600"
                        : strength.label === "Medium"
                          ? "font-semibold text-yellow-600"
                          : "font-semibold text-red-600"
                    }
                  >
                    {strength.label}
                  </span>
                </p>
              </div>
            )}
          </div>

          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-gray-700"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <div className="relative">
              <LockKeyhole
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={17}
              />
              <input
                autoComplete="new-password"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-3 pl-10 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                id="confirmPassword"
                name="confirmPassword"
                onChange={handleInputChange}
                placeholder="Confirm Password"
                required
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
              />
              <button
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                onClick={() =>
                  setShowConfirmPassword((visible) => !visible)
                }
                type="button"
              >
                {showConfirmPassword ? (
                  <EyeOff aria-hidden="true" size={17} />
                ) : (
                  <Eye aria-hidden="true" size={17} />
                )}
              </button>
            </div>
            {formData.confirmPassword && (
              <p
                className={`mt-1 text-xs ${
                  passwordsMatch ? "text-green-600" : "text-red-600"
                }`}
                aria-live="polite"
              >
                {passwordsMatch ? "Password match" : "Password not match"}
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-start gap-2 text-sm text-gray-600">
            <input
              checked={acceptedTerms}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-blue-600 focus:ring-blue-500"
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);
                setErrorMessage("");
              }}
              type="checkbox"
            />
            <span>I agree to the terms and conditions</span>
          </label>

          {errorMessage && (
            <p className="text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-600 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!isFormValid}
            type="submit"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            className="font-semibold text-blue-600 transition hover:text-blue-800"
            href="/auth/login"
          >
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}