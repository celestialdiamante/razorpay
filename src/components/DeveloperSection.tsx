import React from "react";

export default function DeveloperSection() {
  return (
    <section className="w-full bg-slate-900 text-slate-100">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        {/* Heading */}
        <header className="mb-10">
          <h2 className="text-4xl md:text-5xl font-medium leading-tight text-slate-50">
            Razorpay is built
            <br />
            <span className="block text-emerald-500">
              &lt;for developers by developers&gt;
            </span>
          </h2>
        </header>

        {/* main layout */}
        <div className="">
          <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6">
              <div className="space-y-3">
                <div className=" text-emerald-400">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 12h18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">
                    Integrations
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Find all popular platform SDKs, plugin, server integrations
                    in our integration stack.
                  </p>
                  <div className="mt-4">
                    <a className="text-sm text-emerald-400 hover:underline">
                      View Docs →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                <div className=" text-emerald-400">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 12h18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">
                    API Reference
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Find all popular platform SDKs, plugin, server integrations
                    in our integration stack.
                  </p>
                  <div className="mt-4">
                    <a className="text-sm text-emerald-400 hover:underline">
                      View Docs →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                <div className=" text-emerald-400">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 12h18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">
                    Webhooks
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Find all popular platform SDKs, plugin, server integrations
                    in our integration stack.
                  </p>
                  <div className="mt-4">
                    <a className="text-sm text-emerald-400 hover:underline">
                      View Docs →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div>
                  <h4 className="text-2xl font-bold text-slate-100">
                    Try it out <br /> for yourself
                  </h4>
                </div>
              </div>


              <div className="relative">
                <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
                  {/* top bar */}
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-900">
                    <div className="flex items-center gap-3">
                      <span className="bg-slate-700 text-slate-100 rounded-md px-3 py-1 text-sm">
                        Curl
                      </span>
                      <span className="text-xs text-slate-400">
                        change language ▾
                      </span>
                    </div>

                    {/* top-right tiny icons (static) */}
                    <div className="flex items-center gap-2 text-slate-400">
                      <span className="w-3 h-3 rounded-full bg-slate-700" />
                      <span className="w-3 h-3 rounded-full bg-slate-700" />
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="overflow-auto rounded-md">
                      <div className="flex text-sm font-mono text-emerald-300">
                        {/* line numbers */}
                        <div
                          className="select-none text-slate-500 pr-4 text-right"
                          style={{ minWidth: 28 }}
                        >
                          <pre className="leading-6">
                            1{"\n"}2{"\n"}3{"\n"}4{"\n"}5{"\n"}6{"\n"}7{"\n"}8
                            {"\n"}9{"\n"}10
                          </pre>
                        </div>

                        {/* code lines */}
                        <div className="whitespace-pre-wrap">
                          {`curl -X POST https://api.razorpay.com/v1/orders \\
                          -u [YOUR_KEY_ID]:[YOUR_KEY_SECRET] \\
                          -H 'content-type:application/json' \\
                          -d '{`}
                          <div className="text-emerald-200 pl-2">
                            {`    "amount": 500,`}
                          </div>
                          <div className="text-emerald-200 pl-2">
                            {`    "currency": "INR",`}
                          </div>
                          <div className="text-emerald-200 pl-2">
                            {`    "receipt": "qwsaq1",`}
                          </div>
                          <div className="text-emerald-200 pl-2">
                            {`    "partial_payment": true,`}
                          </div>
                          <div className="text-emerald-200 pl-2">
                            {`    "first_payment_min_amount": 230`}
                          </div>
                          {`}'`}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* spacing bottom */}
        <div className="pt-12" />
      </div>
    </section>
  );
}
