# Project architecture

- Store downloaded catalog photos with Lovable Assets and import their `.asset.json` pointers; this keeps binary media out of the repository while preserving stable product URLs.
- The quote catalog (catalog.json) points Lovable Asset photos at repo copies in public/catalog-assets/<asset_id>/<file>; outside tools read the GitHub repo and can't reach the asset host, so every new asset photo must also be copied there.
- Internal alternate part numbers go in a product's `aliasSkus` field: searchable on /products and listed in catalog.json for quote tools, but never rendered to customers.
- After shared quote email template changes, deploy both send-transactional-email and preview-transactional-email, then verify the deployed preview; updating the form alone does not update the sending layout.
