

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight } from "lucide-react";

const tabs = [
  {
    value: "ecom",
    label: "E-Commerce",
    title: "Empower your",
    highlight: "e-commerce business",
    desc:
      "Streamline payment management with a unified dashboard, enabling both online and in-person payment collection while enhancing conversion rates and minimizing fraud.",
    image: "/img/indus.png",
    logos: ["/clients/flipkart.png",
  "/clients/nykaa.png",
  "/clients/zomoto.png",
  "/clients/decathlon.png",
],
  },
  {
    value: "education",
    label: "Education",
    title: "Teach the next",
    highlight: "generation",
    desc:
      "Offer flexible payment plans, subscriptions and secure collections for schools, coaching institutes and edtech platforms.",
    image: "/img/indus.png",
    logos: ["/clients/flipkart.png",
  "/clients/nykaa.png",
  "/clients/zomoto.png",
  "/clients/decathlon.png",
],
  },
  {
    value: "bfsi",
    label: "BFSI",
    title: "Secure payments for",
    highlight: "finance businesses",
    desc:
      "Built for compliance and scale — bank integrations, reports and fraud controls to keep financial workflows rock solid.",
    image: "/img/indus.png",
    logos: ["/clients/flipkart.png",
  "/clients/nykaa.png",
  "/clients/zomoto.png",
  "/clients/decathlon.png",
],
  },
  {
    value: "saas",
    label: "SaaS",
    title: "Bill & retain",
    highlight: "your subscribers",
    desc:
      "Recurring billing, metered usage, and one-click upgrades — everything to manage subscriptions and reduce churn.",
    image: "/img/indus.png",
    logos: ["/clients/flipkart.png",
  "/clients/nykaa.png",
  "/clients/zomoto.png",
  "/clients/decathlon.png",
],
  },
  {
    value: "freelancer",
    label: "Freelancer",
    title: "Get paid faster as a",
    highlight: "freelancer",
    desc:
      "Simple checkout links, instant payouts and professional invoices — focus on your craft, not collections.",
    image: "/img/indus.png",
    logos: ["/clients/flipkart.png",
  "/clients/nykaa.png",
  "/clients/zomoto.png",
  "/clients/decathlon.png",
],
  },
];

export default function IndustryTabs() {
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Heading */}
        <h2 className="text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight">
          Powering every industry.
          <br />
          Powering all disruptors.
        </h2>

        {/* shadcn Tabs */}
        <Tabs defaultValue="ecom" className="mt-6">
          <TabsList className=" space-x-4 bg-white border-b-2 rounded-none ">
            {tabs.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                className="py-3 px-0 text-sm lg:text-lg font-medium shadow-none data-[state=active]:text-blue-700 data-[state=active]:underline data-[state=active]:b data-[state=active]:shadow-none"
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 relative">
            {tabs.map((t) => (
              <TabsContent key={t.value} value={t.value}>
                <div className="rounded-sm overflow-hidden bg-slate-50">
                  <div className="relative h-[420px] md:h-[460px] lg:h-[500px]">
                    <Image
                      src={t.image}
                      alt={`${t.label} background`}
                      fill
                      style={{ objectFit: "cover" }}
                      className="object-center" 
                    />

                    <div
                      id={`panel-${t.value}`}
                      aria-labelledby={`tab-${t.value}`}
                      className="absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 bg-white rounded-sm shadow-xl w-[86%] max-w-[640px] md:w-2/3 lg:w-1/2 p-6 lg:p-10"
                    >
                      <h3 className="text-3xl lg:text-5xl font-semibold text-slate-900 leading-tight">
                        <span className="block">{t.title}</span>
                        <span className="block text-emerald-600">{t.highlight}</span>
                      </h3>

                      <p className="mt-4 text-sm text-slate-600">{t.desc}</p>


                      <div className="mt-6 flex items-center gap-2 ">
                        {t.logos.map((logo, i) => (
                          <div key={i} className="h-6 w-auto opacity-90">
                            <Image
                              src={logo}
                              alt={`logo-${i}`}
                              width={90}
                              height={30}
                              style={{ objectFit: "contain" }}
                            />
                          </div>
                        ))}

                        <div className="text-sm text-slate-500 ml-2">+ 70,000 others</div>
                      </div>

                      {/* CTA */}
                      <div className="mt-6">
                        <Button size={"lg"} className="bg-blue-700 hover:bg-blue-800 text-white shadow-sm">
                          See Solutions &nbsp; <ArrowRight size={14} />
                        </Button>
                      </div>
                    </div>

                    {/* small mobile arrow controls (optional) */}
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 lg:hidden">
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
