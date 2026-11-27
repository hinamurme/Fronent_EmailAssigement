
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LoginUser } from "../Redux/LoginSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(LoginUser({ email, password })).unwrap();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-9 shadow-2xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            AI<span className="text-violet-400">Mail</span>
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Your intelligent email workspace
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-white">
          Welcome back
        </h2>

        <p className="mt-2 mb-7 text-sm text-slate-400">
          Sign in to continue to your account.
        </p>

        <form onSubmit={handleSubmit}>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Email address
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mb-5 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
          />

          <label className="mb-2 block text-sm font-medium text-slate-300">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
          />

          {error && (
            <p className="mt-4 text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-7 w-full rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-slate-500">
          AI Powered Email Management
        </p>
      </div>
    </div>
  );
}
