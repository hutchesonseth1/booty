"use client";

export default function TestCheckoutButton() {
  const handleCheckout = async () => {
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      } else {
        alert("No checkout URL returned");
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
    >
      Test $1 Checkout
    </button>
  );
}
Then just import it in your page, like:

tsx
Copy
Edit
import TestCheckoutButton from "./TestCheckoutButton";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-6">
      <h1 className="text-2xl font-bold">Stripe Checkout Test</h1>
      <TestCheckoutButton />
    </main>
  );
}