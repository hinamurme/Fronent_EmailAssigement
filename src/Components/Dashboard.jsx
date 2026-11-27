
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../Redux/LoginSlice";
import { fetchEmails } from "../Redux/EmailSlice";
import { apiUrl } from "../api";

import Sidebar from "./Sidebar";
import Inbox from "./Inbox";
import AIAssistant from "./AIAssistant";
import Settings from "./Settings";

export default function Dashboard() {
  const dispatch = useDispatch();

  const token = useSelector((state) => state.login.token);
  const { emails = [], status } = useSelector(
    (state) => state.email
  );

  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [page, setPage] = useState("Dashboard");

  // Gmail OAuth callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("gmail") === "connected") {
      setConnected(true);
      window.history.replaceState({}, "", "/");

      dispatch(fetchEmails());
      
    }
  }, [dispatch]);

  // Connect Gmail
  const connectGmail = async () => {
    try {
      setConnecting(true);

      const response = await fetch(
        apiUrl("api/gmail/connect"),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Gmail connection failed"
        );
      }

      if (!data.authUrl) {
        throw new Error("Google authorization URL missing");
      }

      window.location.href = data.authUrl;
    } catch (error) {
      alert(error.message);
      setConnecting(false);
    }
  };

  // Email statistics
  const unread = emails.filter(
    (email) =>
      email.isRead === false || email.unread === true
  ).length;

  // Dashboard content
  const renderDashboard = () => (
    <>
      {/* Header */}
      <header className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-slate-950 max-[760px]:text-xl">
            Welcome back, Hina! 👋
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Your AI-powered Gmail Assistant
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              connected ? "bg-emerald-500" : "bg-amber-400"
            }`}
          />

          <span className="text-xs text-slate-600 max-[760px]:hidden">
            {connected ? "Gmail Connected" : "Gmail not connected"}
          </span>

          <span className="grid h-10 w-10 place-items-center rounded-full bg-violet-700 font-bold text-white">
            H
          </span>
        </div>
      </header>

      {/* Statistics */}
      <section className="mb-6 grid grid-cols-4 gap-3 max-[1100px]:grid-cols-2">

        {/* Total emails */}
        <article className="flex min-h-[95px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-extrabold text-blue-700">
            MAIL
          </span>

          <div>
            <small className="text-xs text-slate-500">
              Total Emails
            </small>

            <strong className="block text-2xl">
              {emails.length}
            </strong>
          </div>
        </article>

        {/* Unread emails */}
        <article className="flex min-h-[95px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-violet-100 text-xs font-extrabold text-violet-700">
            NEW
          </span>

          <div>
            <small className="text-xs text-slate-500">
              Unread Emails
            </small>

            <strong className="block text-2xl">
              {unread}
            </strong>
          </div>
        </article>

        {/* Gmail status */}
        <article className="flex min-h-[95px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 text-xl font-bold text-emerald-600">
            G
          </span>

          <div>
            <small className="text-xs text-slate-500">
              Gmail Status
            </small>

            <strong
              className={`block text-sm ${
                connected
                  ? "text-emerald-600"
                  : "text-slate-500"
              }`}
            >
              {connected ? "Connected" : "Not connected"}
            </strong>
          </div>
        </article>

        {/* AI status */}
        <article className="flex min-h-[95px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-violet-100 text-base font-extrabold text-violet-700">
            AI
          </span>

          <div>
            <small className="text-xs text-slate-500">
              AI Assistant
            </small>

            <strong className="block text-sm text-emerald-600">
              Active
            </strong>
          </div>
        </article>
      </section>

      {/* Refresh button */}
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => dispatch(fetchEmails())}
          disabled={!connected || status === "loading"}
          className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "loading" ? "Refreshing..." : "Refresh Emails"}
        </button>
      </div>

      {/* Gmail content */}
      {connected ? (
        <Inbox />
      ) : (
        <section className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-violet-100 font-bold text-violet-700">
            AI
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Connect your Gmail to get started
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            Bring your inbox into AI Mail and get help
            writing thoughtful replies.
          </p>

          <button
            type="button"
            onClick={connectGmail}
            disabled={connecting}
            className="mt-5 rounded-lg bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:opacity-50"
          >
            {connecting ? "Connecting..." : "Connect Gmail"}
          </button>
        </section>
      )}
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#f3f6fc] text-[#111a35]">

      {/* Sidebar */}
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        onLogout={() => dispatch(logout())}
        unreadCount={unread}
      />

      {/* Main content */}
      <main className="min-w-0 flex-1 px-[30px] py-[25px] max-[1100px]:px-[18px] max-[760px]:px-3 max-[760px]:py-4">

        {page === "Dashboard" && renderDashboard()}

        {page === "Inbox" && (
          <Inbox />
        )}

        {page === "AI Assistant" && (
          <AIAssistant />
        )}

        {page === "Settings" && (
          <Settings />
        )}

      </main>
    </div>
  );
}
