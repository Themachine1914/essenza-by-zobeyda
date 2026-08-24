import { Link, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function ConfirmationPage() {
  const { orderId } = useParams();

  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Thank you</p>
      <h1 className="mt-3 font-display text-4xl">Order received</h1>
      <p className="mt-4 text-ink-soft">
        Reference <span className="font-medium text-ink">{orderId}</span>. If you paid with Zelle,
        status is <strong>pending verification</strong> until the receipt is reviewed. If prices were
        still TBD, we will confirm the total before fulfillment.
      </p>
      <Button to="/shop" className="mt-8">
        Continue shopping
      </Button>
      <p className="mt-6 text-sm">
        <Link to="/" className="text-ink-soft hover:text-wine">
          Back home
        </Link>
      </p>
    </div>
  );
}
