export default function ContributorSettings() {
  return (
    <main className="p-6 md:p-12 lg:p-16">

      <div className="max-w-2xl">

        <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
          Account Settings
        </p>

        <h1 className="angon-bangla mt-4 text-4xl md:text-5xl">
          সেটিংস
        </h1>

        <div className="my-10 angon-rule" />

        <div className="space-y-8">

          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Display Name
            </label>

            <input
              className="angon-input mt-3"
              defaultValue="আলাপন দাস"
            />
          </div>

          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Location
            </label>

            <input
              className="angon-input mt-3"
              defaultValue="সিলেট, বাংলাদেশ"
            />
          </div>

          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Bio
            </label>

            <textarea
              rows={5}
              className="angon-input mt-3 resize-none"
              defaultValue="পথের ধারে, গানের আসরে আর মানুষের মুখে যে ছোট ছোট গল্পগুলি ছড়িয়ে থাকে—সেগুলিই লিখে রাখার চেষ্টা করি।"
            />
          </div>

          <button className="angon-button">
            Save Changes
          </button>

        </div>

      </div>

    </main>
  );
}
