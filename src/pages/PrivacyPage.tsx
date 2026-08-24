import { Flourish } from "../components/ui/Flourish";

export function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Policy</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">Privacy</h1>
      <div className="mt-8 space-y-4 text-ink-soft">
        <p>
          We collect the name, email, phone, and shipping address you enter at checkout so we can
          fulfill your order. Zelle receipts are stored only to verify payment.
        </p>
        <p>
          Payment card data is handled by PayPal. We do not store card numbers on this site.
        </p>
        <p>
          Orders may be saved in Firebase Firestore and receipts in Firebase Storage when those
          services are configured. If they are not configured yet, a copy may be stored in your
          browser for development only.
        </p>
        <p>We do not sell your personal information.</p>
        <p>To request deletion of an order record, email us using the address you used at checkout.</p>
      </div>
    </article>
  );
}
