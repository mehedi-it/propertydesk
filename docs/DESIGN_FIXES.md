These fixes must be applied to every converted page, on top of the Stitch design:
1. Remove all external image URLs and background images (Google UserContent) in: post_property_flat_apartment_form, about_us, contact_us, register_as_buyer_seller. No property photos or image placeholders outside admin screens.
2. browse_properties: replace promotional property titles with the auto label "[Category], [Size] [Unit], [Area]".
3. confirmation_dialogs: remove "Visit ID" / "VISIT #SV-502". No visit ID anywhere.
4. contact_us and public_property_details: remove the words "Inquiry" and "Inquiry Portal"; use "contact" or "site visit request".
5. agent listing_details_status: remove the "Commission Ledger" block.
6. choose_account_type: remove the escrow and commission tracking text.
7. Replace cdn.tailwindcss.com and Google Fonts CDN scripts with the Tailwind setup and next/font. Replace inline scripts with React state.
8. Screen 47b (Developer Project form) is intentionally missing; do not create it.

