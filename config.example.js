// Copy to config.js and add a browser-restricted Google Maps key.
// Restrict the key by HTTP referrer and required APIs in Google Cloud.
// All shipping, GAIA, payment and invoice routes must be authenticated Xindus
// backend endpoints. Never place GAIA credentials or payment secrets in the browser.
window.XINDUS_CONFIG = {
  googleMapsApiKey: "YOUR_RESTRICTED_BROWSER_KEY",
  gaiaClassificationEndpoint: "/api/classification/gaia",
  shippingQuoteEndpoint: "/api/shipments/quote",
  paymentCreateEndpoint: "/api/payments/create",
  paymentStatusEndpoint: "/api/payments/status",
  invoiceGenerateEndpoint: "/api/invoices/generate",
  complianceDocumentUploadEndpoint: "",
  invoiceUploadEndpoint: "/api/invoices/upload",
  shipmentCreateEndpoint: "/api/shipments/create",
  // Replace with the exact confirmed India Post DDP destination country codes.
  indiaPostDDPCountries: []
};
