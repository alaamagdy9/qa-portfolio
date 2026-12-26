# API Tests: Restful-Booker

A Postman collection of 13 requests against the public [Restful-Booker](https://restful-booker.herokuapp.com) practice API.

| Folder | What it checks |
|---|---|
| **1. Booking lifecycle** (10 requests) | Health check, list, create, read, a missing id (404), token auth, update, delete refused without a token (403), delete, and that the deleted booking is gone |
| **2. Known defects** (3 requests) | Input the API should reject but does not. **Expected to fail.** Each one matches a report in [../3-bug-reports.md](../3-bug-reports.md) |

Every request has assertions on status code and response body. The create step saves the new `bookingId`, and the auth step saves the `token`, so later requests reuse them.

## Run it
1. Postman > **Import** > choose `restful-booker.postman_collection.json`
2. Right-click the collection > **Run collection** > **Run**

Or from the command line with Newman:
```bash
npx newman run restful-booker.postman_collection.json
```
