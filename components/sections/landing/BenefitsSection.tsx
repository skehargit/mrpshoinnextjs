export function BenefitsSection() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
    >
      <div className="grid gap-8 border-t border-zinc-200 pt-10 text-sm text-zinc-700 sm:grid-cols-3">
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Automate loyalty
          </h2>
          <p>
            Reward repeat customers with points and cashback automatically every time they shop.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 ">
            Smart WhatsApp follow-ups
          </h2>
          <p>
            Send reminders, offers and feedback requests on autopilotwithout manual work.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 ">
            Reviews that convert
          </h2>
          <p>
            Collect more 5-star reviews on the platforms that matter and showcase social proof.
          </p>
        </div>
      </div>
    </section>
  );
}
