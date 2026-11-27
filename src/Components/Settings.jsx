export default function Settings() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">
        Settings
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Manage your AI Mail preferences.
      </p>

      <div className="mt-8 space-y-6">
        <div className="border-b pb-5">
          <h3 className="font-semibold">Account Settings</h3>
          <p className="mt-1 text-sm text-slate-500">
            Manage your account information.
          </p>
        </div>

        <div className="border-b pb-5">
          <h3 className="font-semibold">Gmail Connection</h3>
          <p className="mt-1 text-sm text-slate-500">
            Manage your connected Gmail account.
          </p>
        </div>

        <div className="border-b pb-5">
          <h3 className="font-semibold">AI Preferences</h3>
          <p className="mt-1 text-sm text-slate-500">
            Manage your AI assistant preferences.
          </p>
        </div>
      </div>
    </section>
  );
}