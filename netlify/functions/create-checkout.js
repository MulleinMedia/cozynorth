// Checkout moved to PayPal Payment Links on Dec 9, 2026 after Stripe closed
// the account. This endpoint is retired; the site no longer calls it.
exports.handler = async () => ({
  statusCode: 410,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: "Checkout has moved to PayPal. Please use the Buy Now buttons on the store page." })
});
