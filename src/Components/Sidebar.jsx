
const links = [
  { label: "Dashboard", icon: "HM" },
  { label: "Inbox", icon: "IN" },
  { label: "AI Assistant", icon: "AI" },
  { label: "Settings", icon: "ST" },
];

export default function Sidebar({
  activePage = "Dashboard",
  onNavigate = () => {},
  onLogout = () => {},
  unreadCount = 0,
}) {
  return (
    <aside className="sticky top-0 flex h-screen min-h-[620px] w-[220px] shrink-0 flex-col bg-[#101d3b] px-3 py-6 text-white transition-all duration-300 max-[760px]:w-[65px] max-[760px]:items-center max-[760px]:px-1">

      {/* Logo */}
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("Dashboard");
        }}
        className="flex flex-col items-start gap-2 px-5 text-white no-underline max-[760px]:items-center max-[760px]:px-0"
      >
        <span className="grid h-10 w-11 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-violet-700 text-sm font-black">
          AM
        </span>

        <strong className="text-[17px] leading-tight max-[760px]:hidden">
          AI Email
          <br />
          Assistant
        </strong>
      </a>

      {/* Navigation */}
      <nav
        className="mt-10 grid gap-2 max-[760px]:mt-7"
        aria-label="Main navigation"
      >
        {links.map(({ label, icon }) => {
          const active = activePage === label;

          return (
            <button
              key={label}
              type="button"
              title={label}
              onClick={() => onNavigate(label)}
              className={`group flex min-h-[46px] w-full items-center gap-3 rounded-lg px-3 text-left text-[13px] transition-all duration-200 max-[760px]:justify-center max-[760px]:px-0 ${
                active
                  ? "bg-blue-700 text-white shadow-lg shadow-blue-950/20"
                  : "bg-transparent text-slate-300 hover:bg-[#1a3159] hover:text-white"
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-[10px] font-extrabold ${
                  active
                    ? "bg-white/15 text-white"
                    : "bg-[#263858] text-slate-300"
                }`}
              >
                {icon}
              </span>

              <span className="flex-1 max-[760px]:hidden">
                {label}
              </span>

              {label === "Inbox" && unreadCount > 0 && (
                <span className="rounded-full bg-rose-500 px-2 py-1 text-[10px] font-bold text-white max-[760px]:hidden">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        type="button"
        onClick={onLogout}
        className="mt-7 flex min-h-[48px] w-full items-center gap-3 border-t border-slate-700 px-3 pt-4 text-left text-[13px] text-slate-300 transition hover:text-white max-[760px]:justify-center max-[760px]:px-0"
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#263858] text-[9px] font-extrabold">
          OUT
        </span>

        <span className="max-[760px]:hidden">
          Logout
        </span>
      </button>

      {/* AI information */}
      <div className="mt-auto rounded-xl bg-gradient-to-br from-indigo-700 to-blue-900 px-3 py-4 text-center text-[11px] leading-5 max-[760px]:hidden">
        <div className="mb-2 text-lg font-bold">
          ✦ AI ✦
        </div>

        <p className="text-blue-100">
          Powered by
        </p>

        <strong className="text-white">
          Llama 3.2
        </strong>
      </div>
    </aside>
  );
}
