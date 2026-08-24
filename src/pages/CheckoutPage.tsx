import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useCartStore } from "../store/cartStore";
import { env } from "../lib/env";
import { createOrder, uploadZelleProof } from "../lib/orders";
import { pricesReady } from "../lib/catalog";
import { PriceTag } from "../components/ui/PriceTag";
import { Button } from "../components/ui/Button";
import type { Customer, PaymentMethodId } from "../types/order";

const emptyCustomer: Customer = {
  name: "",
  email: "",
  phone: "",
  address: { line1: "", line2: "", city: "", state: "", zip: "" },
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const lines = useCartStore((state) => state.lines);
  const clear = useCartStore((state) => state.clear);
  const subtotal = useCartStore((state) => state.subtotal());
  const pendingPrices = !pricesReady(lines.map((line) => line.product));

  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [method, setMethod] = useState<PaymentMethodId>("zelle");
  const [proof, setProof] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const paypalReady = Boolean(env.paypalClientId) && !pendingPrices && subtotal > 0;

  const orderItems = useMemo(
    () =>
      lines.map((line) => ({
        productId: line.product.id,
        name: line.product.name,
        price: line.product.price,
        qty: line.qty,
        image: line.product.image,
      })),
    [lines],
  );

  function validCustomer(): boolean {
    return Boolean(
      customer.name &&
        customer.email &&
        customer.phone &&
        customer.address.line1 &&
        customer.address.city &&
        customer.address.state &&
        customer.address.zip,
    );
  }

  async function placeZelle(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!validCustomer()) {
      setError("Please complete your shipping details.");
      return;
    }
    setBusy(true);
    try {
      const draftId = `pending-${Date.now()}`;
      let zelleProof;
      if (proof) {
        const fileUrl = await uploadZelleProof(draftId, proof);
        zelleProof = {
          fileUrl,
          fileName: proof.name,
          submittedAt: new Date().toISOString(),
        };
      }
      const id = await createOrder({
        items: orderItems,
        subtotal: pendingPrices ? null : subtotal,
        shipping: pendingPrices ? null : 0,
        total: pendingPrices ? null : subtotal,
        pricesPending: pendingPrices,
        customer,
        paymentMethod: "zelle",
        paymentStatus: "pending_verification",
        zelleProof,
        notes: pendingPrices
          ? "Retail prices pending confirmation. Verify Zelle amount with the customer before fulfilling."
          : undefined,
        status: "pending",
      });
      clear();
      navigate(`/order/${id}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this order.");
    } finally {
      setBusy(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl">Your basket is empty</h1>
        <Button to="/shop" className="mt-6">
          Shop the catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
      <form className="space-y-4" onSubmit={placeZelle}>
        <h1 className="font-display text-4xl">Checkout</h1>
        <p className="text-sm text-ink-soft">
          Ships within the United States. Pay with PayPal when prices are live, or send Zelle and
          upload your receipt.
        </p>
        {(
          [
            ["name", "Full name"],
            ["email", "Email"],
            ["phone", "Phone"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="block text-sm">
            {label}
            <input
              required
              type={key === "email" ? "email" : "text"}
              value={customer[key]}
              onChange={(event) => setCustomer({ ...customer, [key]: event.target.value })}
              className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
            />
          </label>
        ))}
        <label className="block text-sm">
          Address
          <input
            required
            value={customer.address.line1}
            onChange={(event) =>
              setCustomer({ ...customer, address: { ...customer.address, line1: event.target.value } })
            }
            className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          Apt / suite
          <input
            value={customer.address.line2}
            onChange={(event) =>
              setCustomer({ ...customer, address: { ...customer.address, line2: event.target.value } })
            }
            className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm">
            City
            <input
              required
              value={customer.address.city}
              onChange={(event) =>
                setCustomer({ ...customer, address: { ...customer.address, city: event.target.value } })
              }
              className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm">
            State
            <input
              required
              value={customer.address.state}
              onChange={(event) =>
                setCustomer({ ...customer, address: { ...customer.address, state: event.target.value } })
              }
              className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm">
            ZIP
            <input
              required
              value={customer.address.zip}
              onChange={(event) =>
                setCustomer({ ...customer, address: { ...customer.address, zip: event.target.value } })
              }
              className="mt-1 w-full rounded-sm border border-ink/15 bg-white px-3 py-2"
            />
          </label>
        </div>

        <fieldset className="mt-6 space-y-3">
          <legend className="font-display text-xl">Payment</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="method"
              checked={method === "zelle"}
              onChange={() => setMethod("zelle")}
            />
            Zelle — send payment, then upload your receipt (pending verification)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="method"
              checked={method === "paypal"}
              onChange={() => setMethod("paypal")}
              disabled={!paypalReady}
            />
            PayPal
            {!paypalReady && (
              <span className="text-ink-soft">
                {pendingPrices ? "(unlocks when prices are confirmed)" : "(add VITE_PAYPAL_CLIENT_ID)"}
              </span>
            )}
          </label>
        </fieldset>

        {method === "zelle" && (
          <div className="catalog-plate rounded-sm p-4 text-sm">
            <p>
              Send Zelle to{" "}
              <strong>{env.zelleHandle ?? "the Essenza Zelle handle (set VITE_ZELLE_HANDLE)"}</strong>
              {env.zelleName ? ` · ${env.zelleName}` : null}.
            </p>
            {pendingPrices && (
              <p className="mt-2 text-ink-soft">
                Amount is Price TBD. Place the reservation now; we will confirm the total before
                asking you to send funds. If you already received an amount, upload the receipt.
              </p>
            )}
            <label className="mt-3 block">
              Receipt (optional until the total is confirmed)
              <input
                type="file"
                accept="image/*,.pdf"
                className="mt-1 block w-full text-sm"
                onChange={(event) => setProof(event.target.files?.[0] ?? null)}
              />
            </label>
            <Button type="submit" className="mt-4" disabled={busy}>
              {busy ? "Saving…" : "Place Zelle order"}
            </Button>
          </div>
        )}

        {method === "paypal" && paypalReady && env.paypalClientId && (
          <PayPalScriptProvider options={{ clientId: env.paypalClientId, currency: "USD" }}>
            <PayPalButtons
              style={{ layout: "vertical", color: "gold", label: "paypal" }}
              disabled={!validCustomer()}
              createOrder={(_data, actions) =>
                actions.order.create({
                  intent: "CAPTURE",
                  purchase_units: [
                    {
                      amount: {
                        currency_code: "USD",
                        value: subtotal.toFixed(2),
                      },
                    },
                  ],
                })
              }
              onApprove={async (_data, actions) => {
                await actions.order?.capture();
                const id = await createOrder({
                  items: orderItems,
                  subtotal,
                  shipping: 0,
                  total: subtotal,
                  pricesPending: false,
                  customer,
                  paymentMethod: "paypal",
                  paymentStatus: "paid",
                  status: "processing",
                });
                clear();
                navigate(`/order/${id}`, { replace: true });
              }}
              onError={() => setError("PayPal could not complete this payment.")}
            />
          </PayPalScriptProvider>
        )}

        {error && <p className="text-sm text-wine">{error}</p>}
      </form>

      <aside className="catalog-plate h-fit rounded-sm p-6">
        <h2 className="font-display text-2xl">Order summary</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {lines.map((line) => (
            <li key={line.product.id} className="flex justify-between gap-3">
              <span>
                {line.product.name} × {line.qty}
              </span>
              <PriceTag price={line.product.price} />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-between border-t border-ink/10 pt-4">
          <span>Total</span>
          {pendingPrices ? (
            <span className="font-display text-wine">Price TBD</span>
          ) : (
            <PriceTag price={subtotal} />
          )}
        </div>
        <Link to="/cart" className="mt-4 inline-block text-sm text-ink-soft hover:text-wine">
          Edit basket
        </Link>
      </aside>
    </div>
  );
}
