const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen flex relative overflow-hidden bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600">
      {/* Animated blobs */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-0 -right-40 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-40 left-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      {/* Left panel - desktop only */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-16 py-20">
        <div className="relative z-10 max-w-lg">
          {/* Logo */}
          <div className="inline-flex flex items-center gap-4 px-10 py-7 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <span className="text-white font-black text-3xl">Punote</span>
          </div>

          <br/>
            <br />
          <h1 className="text-5xl font-black text-white mb-15 leading-tight">
            Your ideas,
            <br />
            <span className="text-white/80">organized.</span>
          </h1>

          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            The most beautiful way to capture and organize your thoughts.
          </p>
          <br/>
          {/* Features */}
          <div className="space-y-4">
            {[
              { icon: "M5 13l4 4L19 7", text: "Beautiful & Intuitive" },
              { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", text: "Secure & Private" },
              {icon: "M13 10V3L4 14h7v7l9-11h-7z", text: "AI Powered" }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                  </svg>
                </div>
                <span className="text-white/90 font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <span className="text-white font-black text-lg">Punote</span>
          </div>

          {/* Card */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl p-10 border border-white/20">
            <h2 className="text-3xl font-black text-gray-900 mb-2">{title}</h2>
            {subtitle && <p className="text-gray-500 mb-8">{subtitle}</p>}
            {!subtitle && <div className="mb-8" />}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
