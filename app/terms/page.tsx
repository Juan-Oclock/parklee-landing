export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
            Simple terms for a simple app. By using Parklee, you agree to these terms.
          </p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">The basics</h2>
          <p className="text-zinc-400 mb-4 leading-relaxed">
            Parklee is provided &quot;as is&quot; to help you remember where you parked. The app uses your device&apos;s GPS to save locations 
            and provides directions back to your car. That&apos;s it.
          </p>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Your responsibilities</h2>
          <ul className="space-y-3 text-zinc-400">
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>Follow local parking laws and regulations</span>
            </li>
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>Ensure your device&apos;s location services are accurate</span>
            </li>
            <li className="flex items-start">
              <span className="text-parklee-green mr-2">•</span>
              <span>Remember that GPS can sometimes be inaccurate</span>
            </li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Limitations</h2>
          <p className="text-zinc-400 leading-relaxed">
            We&apos;re not responsible for parking tickets, towing, or any issues that arise from using the app. 
            GPS accuracy depends on your device and environmental conditions. Always use your own judgment.
          </p>
        </div>
      </div>
    </div>
  );
}
