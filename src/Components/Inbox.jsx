
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmails, selectEmail } from "../Redux/EmailSlice";
import EmailDetails from "./EmailDetails";

export default function Inbox() {
  const dispatch = useDispatch();

  const { emails, loading, error, selectedEmail } = useSelector(
    (state) => state.email
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchEmails());
  }, [dispatch]);

  // Search functionality
  const filteredEmails = emails.filter((email) => {
    const query = search.toLowerCase().trim();

    if (!query) return true;

    return (
      (email.from || "").toLowerCase().includes(query) ||
      (email.subject || "").toLowerCase().includes(query) ||
      (email.snippet || "").toLowerCase().includes(query) ||
      (email.body || "").toLowerCase().includes(query)
    );
  });

  return (
    <div className="grid min-h-[calc(100vh-167px)] grid-cols-[minmax(330px,34%)_minmax(0,1fr)] gap-2 max-[1100px]:grid-cols-[minmax(280px,38%)_minmax(0,1fr)] max-[760px]:grid-cols-1 max-[760px]:min-h-0">

      <section className="flex max-h-[calc(100vh-167px)] flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white shadow-sm max-[760px]:max-h-[40vh]">

        <div className="flex min-h-[60px] items-center justify-between gap-2 px-3 py-2">

          <h2 className="m-0 whitespace-nowrap text-[19px] font-bold">
            Inbox ({emails.length})
          </h2>

          <label className="flex h-9 min-w-0 items-center rounded-full border border-slate-200 px-2.5 text-[10px] text-slate-600 focus-within:border-violet-500">

            <span className="sr-only">Search emails</span>

            <input
              type="search"
              aria-label="Search emails"
              placeholder="Search emails..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-[120px] min-w-0 border-0 bg-transparent text-[11px] outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="ml-1 text-sm text-slate-500"
              >
                ×
              </button>
            )}

          </label>
        </div>

        {loading && (
          <p className="p-4 text-sm text-slate-500">
            Loading emails...
          </p>
        )}

        {error && (
          <p className="p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {!loading && filteredEmails.length === 0 && (
          <p className="p-4 text-sm text-slate-500">
            {search ? "No matching emails found." : "No emails found."}
          </p>
        )}

        <div className="overflow-y-auto border-t border-slate-200">

          {filteredEmails.map((email, index) => (
            <button
              key={email.id}
              type="button"
              className={`flex min-h-[82px] w-full items-center gap-2.5 border-b border-slate-200 px-2.5 py-3 text-left hover:bg-slate-50 ${
                selectedEmail?.id === email.id
                  ? "bg-blue-50"
                  : "bg-white"
              }`}
              onClick={() => dispatch(selectEmail(email))}
            >

              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />

              <div
                className={`grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full text-base font-bold ${
                  [
                    "bg-sky-100 text-sky-700",
                    "bg-pink-100 text-pink-700",
                    "bg-emerald-100 text-emerald-700",
                    "bg-violet-100 text-violet-700",
                    "bg-amber-100 text-amber-700",
                    "bg-cyan-100 text-cyan-700",
                  ][index % 6]
                }`}
              >
                {(email.from || "U").charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">

                <div className="flex justify-between gap-2">
                  <strong className="truncate text-xs">
                    {email.from || "Unknown sender"}
                  </strong>

                  <time className="shrink-0 text-[10px] text-slate-500">
                    {email.date || ""}
                  </time>
                </div>

                <h4 className="my-1 truncate text-[11px] font-semibold">
                  {email.subject || "(No subject)"}
                </h4>

                <p className="m-0 truncate text-[10px] text-slate-500">
                  {email.snippet || "Open to read this message."}
                </p>

              </div>
            </button>
          ))}

        </div>
      </section>

      <EmailDetails />

    </div>
  );
}
