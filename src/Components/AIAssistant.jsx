import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendChatMessage } from "../Redux/AiSlice";

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();

  const { messages, status, error } = useSelector(
    (state) => state.ai
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || status === "loading") return;

    dispatch(sendChatMessage(message.trim()));
    setMessage("");
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">
        AI Assistant
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Ask anything about your emails.
      </p>

      <div className="mt-6 min-h-[350px] space-y-4">
        {messages.map((item, index) => (
          <div
            key={index}
            className={`max-w-[80%] rounded-xl p-3 text-sm ${
              item.role === "user"
                ? "ml-auto bg-violet-100"
                : "bg-slate-100"
            }`}
          >
            {item.text}
          </div>
        ))}

        {status === "loading" && (
          <p className="text-sm text-violet-600">
            AI is thinking...
          </p>
        )}

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask AI something..."
          className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
        />

        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-xl bg-violet-700 px-6 text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}
