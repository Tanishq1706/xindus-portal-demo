// Public browser configuration only. Never put private tokens or server secrets here.
// These values should point to authenticated, same-origin Xindus backend routes.
window.XINDUS_CONFIG = {
  googleMapsApiKey: "",
  gaiaClassificationEndpoint: "",
  shippingQuoteEndpoint: "",
  paymentCreateEndpoint: "",
  paymentStatusEndpoint: "",
  invoiceGenerateEndpoint: "",
  invoiceUploadEndpoint: "",
  complianceDocumentUploadEndpoint: "",
  shipmentCreateEndpoint: "",
  // ISO 3166-1 alpha-2 country codes where India Post supports DDP.
  // Keep empty until the confirmed Xindus DDP lane list is supplied.
  indiaPostDDPCountries: []
};
