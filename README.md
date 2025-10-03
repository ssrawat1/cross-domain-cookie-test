# Cross-Origin Cookie Setting Behavior — Local Test Environment

This project demonstrates how browsers **set cookies** across different domains and subdomains, using different `SameSite` attribute values. It includes a **local HTTPS setup** to test real-world secure cookie behavior.

---

## Overview

Typically, in production:

- Backend runs on a subdomain of the frontend (e.g., `app.example.com` & `api.example.com`).
- Cookies can be shared using `SameSite=Lax` or `SameSite=Strict`.

This project explores **what happens when frontend and backend run on completely different domains** and when cookies are actually set by the browser.

---

## Why HTTPS is Important

- Modern browsers **require `Secure` cookies** to be sent or set only over **HTTPS**.
- Cookies with `SameSite=None` **must** have the `Secure` flag; otherwise, the browser **will not set them**.
- For local development:
  - You can create a **self-signed HTTPS certificate**.
  - Browsers may warn, but you can accept it to test secure cookies locally.
- In production, always use **CA-signed certificates** (e.g., Let’s Encrypt, DigiCert, GoDaddy).

---

## Key Points — When Browsers Set Cookies

| `SameSite` | Same-Site Request | Cross-Site Top-Level Navigation (GET/POST/PUT/DELETE) | Cross-Site Programmatic Request (fetch/XHR)  |
| ---------- | ----------------- | ----------------------------------------------------- | -------------------------------------------- |
| None       | ✅ Cookie is set  | ✅ Cookie is set (requires `Secure` + HTTPS)          | ✅ Cookie is set (requires `Secure` + HTTPS) |
| Lax        | ✅ Cookie is set  | ✅ Cookie is set                                      | ❌ Cookie **not** set                        |
| Strict     | ✅ Cookie is set  | ❌ Cookie **not** set                                 | ❌ Cookie **not** set                        |

**Notes:**

- `SameSite=None` + `Secure` is required for cross-site cookies to be **accepted by the browser**.
- `Lax` cookies are set on **any top-level navigation**, including GET, POST, PUT, DELETE, even across domains.
- Programmatic requests (fetch/XHR) from cross-site origins will **not** set Lax or Strict cookies.
- `Strict` cookies only allow same-site responses.

---

## Local Test Setup

### 1. Update Hosts File

Map local domains for testing:

- 127.0.0.1 productions.test
- 127.0.0.2 backend.production.test
