import { Button } from "@/components/ui/button";

export default function PromoHeroExact() {
  return (
    <div className="w-full">
      <div className="container mx-auto py-12 lg:py-16">
        <div className="bg-[url('/img/promo-1.png')] bg-no-repeat bg-center bg-cover h-[300px] w-full rounded-md p-12 ">
          <div>
            <h3 className="text-3xl lg:text-4xl font-medium leading-snug text-white">
              Accept payments in 130+ currencies. <br />
              Go global today!
            </h3>
          </div>
          <div className="mt-16">
            <Button
              size={"lg"}
              className="text-lg  text-blue-700 bg-white hover:bg-slate-100 shadow-md"
            >
              Accept International Payments
            </Button>
          </div>
        </div>

        {/* BOTTOM HEADLINE */}
        <div className="mt-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight">
            The all in one{" "}
            <span className="text-emerald-600">finance platform</span>
            <br />
            you’ve been looking for
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span className="text-slate-400">With Razorpay, you can:</span>

            <div className="h-6 w-px bg-slate-200 mx-3" />

            {[
              "Accept Payments",
              "Make Payouts",
              "Start Business Banking",
              "Automate Payroll",
              "Get Credit & Loans",
            ].map((pill) => (
              <button
                key={pill}
                className="text-sm font-medium hover:underline text-slate-800"
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
