
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function EmailDetails() {
  const email = useSelector((state) => state.email.selectedEmail);
  const token = useSelector((state) => state.login.token);

  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Reset reply when another email is selected
  useEffect(() => {
    setReply("");
    setIsEditing(false);
    setError("");
    setSuccess("");
  }, [email?.id]);

  // Generate AI Reply
  const generateReply = async () => {
    if (!email) return;

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/ai/email-reply`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            emailSubject: email.subject,
            emailBody: email.body,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to generate reply");
      }

      setReply(data.reply);
      setIsEditing(false);
    } catch (err) {
      setError(err.message || "Unable to generate reply");
    } finally {
      setLoading(false);
    }
  };

  // Save edited reply
  const saveEdit = () => {
    if (!reply.trim()) {
      setError("Reply cannot be empty");
      return;
    }

    setIsEditing(false);
    setError("");
    setSuccess("Changes saved. Review your reply before sending.");
  };

  // Approve and Send Email
  const approveAndSend = async () => {
    if (!email?.id || !reply.trim()) {
      setError("Email or reply message is missing");
      return;
    }

    try {
      setSending(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/gmail/reply`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            emailId: email.id,
            body: reply,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send email");
      }

      setSuccess(`Email successfully sent to ${data.to}`);
      setIsEditing(false);
    } catch (err) {
      setError(err.message || "Unable to send email");
    } finally {
      setSending(false);
    }
  };

  if (!email) {
    return (
      <section className="flex min-h-[calc(100vh-167px)] flex-col items-center justify-center rounded-[14px] border border-slate-200 bg-white text-center max-[760px]:min-h-[45vh]">
        <div className="grid h-16 w-16 place-items-center rounded-[20px] bg-violet-100 text-sm font-bold text-violet-700">
          MAIL
        </div>
        <h2 className="mt-4 text-xl font-bold">Select an email</h2>
        <p className="max-w-[300px] text-[13px] text-slate-500">
          Choose an email to read it and generate an AI reply.
        </p>
      </section>
    );
  }

  return (
    <section className="flex min-h-[calc(100vh-167px)] flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white px-4 pb-3 max-[760px]:min-h-[45vh] max-[760px]:px-2.5">

      {/* Toolbar */}
      <div className="-mx-4 flex min-h-[55px] items-center gap-2 border-b border-slate-200 px-3 py-2 max-[760px]:-mx-2.5 max-[760px]:gap-1 max-[760px]:px-2">
        <span className="flex-1" />

        <button
          className="rounded-lg bg-violet-700 px-3 py-2 text-[10px] font-semibold text-white hover:bg-violet-800 disabled:opacity-50"
          onClick={generateReply}
          disabled={loading || sending}
        >
          {loading ? "Generating..." : "Generate AI Reply"}
        </button>
      </div>

      {/* Original Email */}
      <div className="flex items-center gap-3 py-4">
        <div className="grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full bg-blue-600 text-lg text-white">
          {(email.from || "U").charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <strong className="block truncate text-[13px]">
            {email.subject || "(No subject)"}
          </strong>
          <small className="mt-1 block text-[10px] text-slate-600">
            {email.from || "Unknown sender"} to me
          </small>
        </div>

        <time className="whitespace-nowrap text-[10px] text-slate-600 max-[760px]:hidden">
          {email.date || ""}
        </time>
      </div>

      <div className="flex-1 whitespace-pre-wrap break-words px-1 py-3 text-[13px] leading-7">
        {email.body || email.snippet || "No email body available."}
      </div>

      {/* Error */}
      {error && (
        <p className="mb-2 rounded-lg bg-red-50 p-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Success */}
      {success && (
        <p className="mb-2 rounded-lg bg-green-50 p-2 text-sm text-green-700">
          {success}
        </p>
      )}

      {/* AI Reply */}
      {reply && (
        <div className="mt-auto rounded-xl border border-violet-200 bg-violet-50 p-3">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <strong className="text-[12px] text-violet-950">
              AI Generated Reply
            </strong>

            <div className="flex flex-wrap gap-2">

              <button
                className="rounded-lg bg-violet-700 px-2.5 py-2 text-[10px] text-white disabled:opacity-50"
                onClick={generateReply}
                disabled={loading || sending}
              >
                Regenerate
              </button>

              <button
                className="rounded-lg border border-violet-300 px-2.5 py-2 text-[10px] disabled:opacity-50"
                onClick={() => {
                  navigator.clipboard?.writeText(reply);
                }}
                disabled={sending}
              >
                Copy
              </button>

              {!isEditing ? (
                <button
                  className="rounded-lg border border-violet-400 bg-white px-3 py-2 text-[10px] font-semibold text-violet-800 disabled:opacity-50"
                  onClick={() => {
                    setIsEditing(true);
                    setSuccess("");
                    setError("");
                  }}
                  disabled={sending}
                >
                  Edit
                </button>
              ) : (
                <button
                  className="rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-semibold text-white disabled:opacity-50"
                  onClick={saveEdit}
                  disabled={sending}
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>

          {/* Reply Text */}
          <textarea
            className="w-full resize-y rounded-lg border border-violet-200 bg-white p-3 text-[12px] leading-6 outline-none focus:border-violet-500 disabled:bg-violet-50"
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            readOnly={!isEditing || sending}
            rows={5}
          />

          {/* Approve and Send */}
          <button
            className="mt-3 w-full rounded-lg bg-green-600 px-4 py-3 text-xs font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={approveAndSend}
            disabled={sending || loading || !reply.trim() || isEditing}
          >
            {sending ? "Sending Email..." : "✓ Approve & Send Email"}
          </button>

          {isEditing && (
            <p className="mt-2 text-center text-[10px] text-violet-700">
              Save your changes before approving and sending.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
