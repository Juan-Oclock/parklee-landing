export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
            Your privacy is fundamental to how we built Parklee. We believe your data belongs to you, and only you.
          </p>
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">What we don&apos;t collect</h2>
          <ul className="space-y-3 text-zinc-400">
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>No personal information - we don&apos;t even know you&apos;re using the app</span>
            </li>
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>No location tracking - your parking spots stay on your device</span>
            </li>
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>No analytics or crash reporting - complete privacy</span>
            </li>
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>No third-party services - the app works 100% offline</span>
            </li>
          </ul>
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">How it works</h2>
          <p className="text-zinc-400 leading-relaxed">
            All data is stored locally using your device&apos;s secure storage. When you delete the app, all data is permanently removed. 
            There are no accounts, no cloud backups, and no way for us or anyone else to access your parking history.
          </p>
        </div>
      </div>
    </div>
  );
}

