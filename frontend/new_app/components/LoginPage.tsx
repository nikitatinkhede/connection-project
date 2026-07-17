"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("login");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Signup state
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [signupError, setSignupError] = useState("");

  const switchMode = (next: Mode) => {
    setLoginError("");
    setSignupError("");
    setMode(next);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!loginEmail || !loginPassword) {
      setLoginError("Please enter both email and password.");
      return;
    }

    setIsSubmitting(true);

    localStorage.setItem(
      "employee-dashboard-user",
      JSON.stringify({ email: loginEmail, isLoggedIn: true })
    );

    setTimeout(() => {
      router.push("/dashboard");
    }, 400);
  };

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    setSignupError("");

    if (!name || !signupEmail || !signupPassword || !confirmPassword) {
      setSignupError("Please fill in every field.");
      return;
    }

    if (signupPassword !== confirmPassword) {
      setSignupError("Passwords do not match.");
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);

    localStorage.setItem(
      "employee-dashboard-user",
      JSON.stringify({ email: signupEmail, name, isLoggedIn: true })
    );

    setTimeout(() => {
      router.push("/dashboard");
    }, 400);
  };

  return (
    <div className="flip-scene bg-slate-50">
      <div className={`flip-card ${mode === "signup" ? "is-flipped" : ""}`}>
        {/* Front page: Sign in */}
        <div className="flip-face">
          <div className="w-full flex">
            {/* Left branding panel */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900">
              <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl" />

              <div className="relative z-10 flex flex-col justify-between p-12 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-bold text-lg backdrop-blur">
                    N
                  </div>
                  <span className="text-xl font-semibold tracking-tight">
                    Nova
                  </span>
                </div>

                <div className="max-w-md">
                  <h1 className="text-4xl font-bold leading-tight mb-4">
                    Manage your team, all in one place.
                  </h1>
                  <p className="text-indigo-100/80 text-lg">
                    Track people, projects, and performance from a single
                    professional dashboard built for growing teams.
                  </p>
                </div>

                <p className="text-sm text-indigo-100/60">
                  &copy; {new Date().getFullYear()} Nova. All rights reserved.
                </p>
              </div>
            </div>

            {/* Right form panel */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-slate-50">
              <div className="w-full max-w-sm">
                <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                    N
                  </div>
                  <span className="text-xl font-semibold tracking-tight text-slate-900">
                    Nova
                  </span>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Welcome back
                  </h2>
                  <p className="text-slate-500 mt-1.5 text-sm">
                    Sign in to access your dashboard
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block mb-1.5 text-sm font-medium text-slate-700"
                    >
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block mb-1.5 text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>

                  {loginError && (
                    <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3.5 py-2.5">
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-indigo-700 active:bg-indigo-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Signing in…" : "Sign in"}
                  </button>
                </form>

                <p className="mt-8 text-center text-sm text-slate-500">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Sign up
                  </button>
                </p>

                <p className="mt-3 text-center text-xs text-slate-400">
                  Demo build — enter any email and password to continue.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back page: Sign up */}
        <div className="flip-face flip-face-back">
          <div className="w-full flex">
            {/* Right form panel now sits on the left since the page is mirrored */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-slate-50 order-2 lg:order-1">
              <div className="w-full max-w-sm">
                <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                    N
                  </div>
                  <span className="text-xl font-semibold tracking-tight text-slate-900">
                    Nova
                  </span>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Create your account
                  </h2>
                  <p className="text-slate-500 mt-1.5 text-sm">
                    Get started with Nova in a few seconds
                  </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block mb-1.5 text-sm font-medium text-slate-700"
                    >
                      Full name
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jordan Lee"
                      className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block mb-1.5 text-sm font-medium text-slate-700"
                    >
                      Email address
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="signup-password"
                        className="block mb-1.5 text-sm font-medium text-slate-700"
                      >
                        Password
                      </label>
                      <input
                        id="signup-password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="••••••••"
                        className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="signup-confirm"
                        className="block mb-1.5 text-sm font-medium text-slate-700"
                      >
                        Confirm
                      </label>
                      <input
                        id="signup-confirm"
                        type="password"
                        autoComplete="new-password"
                        placeholder="••••••••"
                        className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  {signupError && (
                    <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3.5 py-2.5">
                      {signupError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-indigo-700 active:bg-indigo-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Creating account…" : "Create account"}
                  </button>
                </form>

                <p className="mt-8 text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Sign in
                  </button>
                </p>

                <p className="mt-3 text-center text-xs text-slate-400">
                  Demo build — no verification email is sent.
                </p>
              </div>
            </div>

            {/* Left branding panel, themed for signup */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 order-1 lg:order-2">
              <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl" />

              <div className="relative z-10 flex flex-col justify-between p-12 text-white">
                <div className="flex items-center gap-3 justify-end">
                  <span className="text-xl font-semibold tracking-tight">
                    Nova
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-bold text-lg backdrop-blur">
                    N
                  </div>
                </div>

                <div className="max-w-md ml-auto text-right">
                  <h1 className="text-4xl font-bold leading-tight mb-4">
                    Join Nova and get set up in minutes.
                  </h1>
                  <p className="text-indigo-100/80 text-lg">
                    Create an account to start tracking your team&apos;s
                    people, projects, and performance.
                  </p>
                </div>

                <p className="text-sm text-indigo-100/60 text-right">
                  &copy; {new Date().getFullYear()} Nova. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
