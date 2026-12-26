# Bug Reports

Three defects found in the Restful-Booker API, each reproduced with real requests.

| ID | Title | Severity | Priority |
|---|---|---|---|
| API-01 | Creating a booking with a missing required field returns 500 instead of 400 | Major | High |
| API-02 | A booking with a checkout date before the checkin date is accepted | Major | High |
| API-03 | A booking with a negative total price is accepted | Major | Medium |

---

## API-01: Creating a booking with a missing required field returns 500 instead of 400

| | |
|---|---|
| **Component** | `POST /booking`, https://restful-booker.herokuapp.com |
| **Severity / Priority** | Major / High |
| **Environment** | curl, 26 Dec 2026 |

**Steps to reproduce**
1. Send `POST /booking` with headers `Content-Type: application/json` and `Accept: application/json`
2. Use this body, which has no `firstname`:
   ```json
   {"lastname":"Portfolio","totalprice":150,"depositpaid":true,
    "bookingdates":{"checkin":"2027-01-10","checkout":"2027-01-12"}}
   ```

**Expected result:** `400 Bad Request` with a message naming the missing field.

**Actual result:** `500 Internal Server Error` with the body `Internal Server Error`.

**Impact:** A client mistake is reported as a server crash. The caller cannot tell what to fix, and server error monitoring fills with noise.

---

## API-02: A booking with a checkout date before the checkin date is accepted

| | |
|---|---|
| **Component** | `POST /booking` |
| **Severity / Priority** | Major / High |
| **Environment** | curl, 26 Dec 2026 |

**Steps to reproduce**
1. Send `POST /booking` with:
   ```json
   {"firstname":"Test","lastname":"Portfolio","totalprice":150,"depositpaid":true,
    "bookingdates":{"checkin":"2027-01-12","checkout":"2027-01-10"}}
   ```

**Expected result:** `400 Bad Request`, because checkout is two days before checkin.

**Actual result:** `200 OK`. The booking is created and returned with `checkin 2027-01-12` and `checkout 2027-01-10`.

**Impact:** Impossible bookings are stored. Anything that calculates nights or price from the dates will produce wrong or negative values.

---

## API-03: A booking with a negative total price is accepted

| | |
|---|---|
| **Component** | `POST /booking` |
| **Severity / Priority** | Major / Medium |
| **Environment** | curl, 26 Dec 2026 |

**Steps to reproduce**
1. Send `POST /booking` with `"totalprice": -50` and otherwise valid fields.

**Expected result:** `400 Bad Request`. A price cannot be negative.

**Actual result:** `200 OK`. The booking is stored with `"totalprice": -50`.

**Impact:** Negative amounts can reach invoicing and reporting.
