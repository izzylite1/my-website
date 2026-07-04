import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import giftCard from "@/assets/samsclub-giftcard.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Earn up to $750 to Shop at Sam's Club" },
      { name: "description", content: "Claim your exclusive Sam's Club reward — available for a limited time. Complete simple deals and save big." },
      { property: "og:title", content: "Earn up to $750 to Shop at Sam's Club" },
      { property: "og:description", content: "Claim your exclusive Sam's Club reward — available for a limited time." },
    ],
  }),
  component: Index,
});

const faqs = [
  {
    q: "Why should I complete 4-5 deals?",
    a: "Completing the required deals unlocks the full $750 reward value. Each deal contributes to your total earnings.",
  },
  {
    q: "What do the deals consist of?",
    a: "Deals range from free trials, sign-ups, and surveys to product samples from our trusted partners.",
  },
  {
    q: "How long will it take me?",
    a: "Most members complete the program within 15-30 minutes depending on the deals selected.",
  },
  {
    q: "How do I claim my reward?",
    a: "Once you finish the required deals, your voucher is delivered to the email you provided.",
  },
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [guideOpen, setGuideOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#f1f3f5]">
      <header className="bg-primary py-5 flex items-center justify-center">
        <div className="flex items-center gap-2 text-primary-foreground">
          <span className="text-2xl font-bold tracking-tight">Sam's Club</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rotate-45 border-2 border-primary-foreground rounded-sm">
            <span className="-rotate-45 text-xs font-bold">◇</span>
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-md px-5 py-8 space-y-6">
        <img
          src={giftCard}
          alt="Sam's Club $750 gift card"
          width={1024}
          height={640}
          className="w-full rounded-xl shadow-lg"
        />

        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold leading-tight text-foreground">
            Earn up to <span className="text-primary">$750</span> to Shop at{" "}
            <span className="text-primary">Sam's Club</span>
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Claim your exclusive reward - available for a limited time! Complete simple deals and save big on all Sam's Club purchases.
          </p>
        </div>

        <a
          href="https://giftclick.org/aff_c?offer_id=4252&aff_id=189790"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-full bg-primary py-4 text-primary-foreground font-semibold text-lg flex items-center justify-center gap-2 shadow-md hover:bg-primary/90 transition"
        >
          Start Now <ArrowRight className="h-5 w-5" />
        </a>

        <section className="bg-card rounded-2xl p-6 shadow-sm">
          <button
            onClick={() => setGuideOpen(!guideOpen)}
            className="w-full flex items-center justify-between"
          >
            <h2 className="text-2xl font-bold text-foreground">Quick Start Guide</h2>
            <ChevronDown className={`h-6 w-6 transition ${guideOpen ? "rotate-180" : ""}`} />
          </button>
          {guideOpen && (
            <ul className="mt-5 space-y-5">
              {[
                { t: "Provide a valid email address", s: "For instant notification" },
                { t: "Complete 3-5 required deals", s: "Earn your discount" },
                { t: "Claim your voucher and redeem your discount", s: "Start saving today" },
              ].map((item) => (
                <li key={item.t} className="flex gap-3">
                  <span className="flex-shrink-0 h-7 w-7 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-bold text-foreground leading-snug">{item.t}</p>
                    <p className="text-primary text-sm">{item.s}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-card rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <div className="divide-y divide-border">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="text-foreground">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 flex-shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <p className="pb-4 text-muted-foreground text-sm">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <a
          href="https://giftclick.org/aff_c?offer_id=4252&aff_id=189790"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-full bg-primary py-4 text-primary-foreground font-semibold text-lg flex items-center justify-center gap-2 shadow-md hover:bg-primary/90 transition"
        >
          Start Now <ArrowRight className="h-5 w-5" />
        </a>
      </main>
    </div>
  );
}
