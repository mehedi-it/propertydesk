# PropertyDesk SMS Provider Adapter Integration Guide

PropertyDesk implements a pluggable `SmsProvider` interface for SMS dispatches (login PIN, account approvals, rejection notifications, match alerts, site visits, and offers).

## 1. Architecture Overview

- **Interface**: Defined in `lib/sms/types.ts`:
  ```typescript
  export interface SmsProvider {
    name: string;
    send(to: string, text: string): Promise<{ ok: boolean; id?: string; error?: string }>;
  }
  ```
- **Fake Provider (Default)**: Located in `lib/sms/providers/fake.ts`. Used in local development and test suites. Prints masked PINs to console outside production.
- **Bangladeshi Gateway Provider**: Located in `lib/sms/providers/bangladesh-gateway.ts`. Clean placeholder adapter ready for production aggregators.
- **Provider Selector**: Configured via the `SMS_PROVIDER` environment variable (defaults to `fake`).

## 2. Supported Bangladeshi Gateways

The adapter is engineered to seamlessly integrate with any DLR-compliant Bangladeshi SMS aggregator:
- **Greenweb BD**
- **BulkSMS BD**
- **Infozillion (Teletalk)**
- **SSL Wireless**
- **Mimsms / Elitbuzz**

## 3. Production Configuration Steps

1. **Obtain Aggregator Credentials**:
   - API Key / Token (`BD_SMS_API_KEY`)
   - Registered Sender ID / Masking (`BD_SMS_SENDER_ID`), approved by BTRC (e.g. `PropertyDesk`).
2. **Store Secrets in Cloudflare Workers**:
   ```bash
   npx wrangler secret put BD_SMS_API_KEY
   npx wrangler secret put BD_SMS_SENDER_ID
   ```
3. **Set Provider Selection**:
   In `wrangler.jsonc` (or via Cloudflare Dashboard):
   ```json
   "vars": {
     "SMS_PROVIDER": "bangladesh_gateway"
   }
   ```
4. **Implement HTTP Dispatch**:
   Uncomment the HTTP fetch block in `lib/sms/providers/bangladesh-gateway.ts` tailored to the selected vendor's API documentation.

## 5. Visual Admin Panel (/admin/sms/gateway) & Worked Examples

Administrators can configure, test, and activate any standard HTTP SMS gateway directly from `/admin/sms/gateway` without changing source code. The secret API key is securely encrypted at rest using AES-GCM (`SETTINGS_ENCRYPTION_KEY`).

### Example 1: Greenweb BD (Form-urlencoded POST)
- **Provider Name**: `Greenweb BD`
- **Method**: `POST`
- **Endpoint URL**: `https://api.greenweb.com.bd/api.php`
- **Format**: `x-www-form-urlencoded`
- **Number Format**: `8801XXXXXXXXX`
- **API Key Param**: `token`
- **Recipient Param**: `to`
- **Message Param**: `message`
- **Extra Params**: `json=1`
- **Success Match Rule**: `2xx` or `SUCCESS`

### Example 2: BulkSMS BD (JSON POST)
- **Provider Name**: `BulkSMS BD`
- **Method**: `POST`
- **Endpoint URL**: `https://bulksmsbd.net/api/smsapi`
- **Format**: `application/json`
- **Number Format**: `8801XXXXXXXXX`
- **API Key Param**: `api_key`
- **Sender ID Param**: `senderid`
- **Recipient Param**: `number`
- **Message Param**: `message`
- **Success Match Rule**: `1101` or `response_code": 202`


