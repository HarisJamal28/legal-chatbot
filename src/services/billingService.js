// Placeholder for payments. Connect your provider here (Stripe, JazzCash, Easypaisa, ...):
// create a checkout session on your backend for the chosen plan, then redirect the user to it.
export async function startCheckout({ plan, yearly }) { // eslint-disable-line no-unused-vars
  const err = new Error("Online payments aren't available yet. Please check back soon.");
  err.code = "BILLING_NOT_CONFIGURED";
  throw err;
}
