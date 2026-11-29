# Bitly API tests (Postman + Newman)

API tests for the [Bitly v4 REST API](https://dev.bitly.com/api-reference), written as a Postman collection
and run headless with Newman. They follow one short link through its life: look up the account, shorten a
URL, read the new link back, change its title, and confirm the change.

## What is covered

| Request | Checks |
|---|---|
| `GET /user` | Status 200 and response time; account is active, email verified and matches, login and name match; saves the default group for later requests |
| `POST /shorten` | Link id returned and saved; link not archived; link belongs to the account's group |
| `GET /bitlinks/{id}` | Link id present, not archived, right group, created by this user, has a title |
| `PATCH /bitlinks/{id}` | Sends a new random title; response has the link id, right group and owner, and a title |
| `GET /bitlinks/{id}` again | The new title is returned, retrying every 500 ms for up to 10 seconds while the change propagates |

## How it is built

- **Shared checks:** status code and response time are tested once at collection level for every request.
- **Chained requests:** each request saves what the next one needs (group, link id, expected title) in
  collection variables.
- **Fail fast:** if a request does not return 200, the run stops instead of producing a cascade of failures.
- **Eventual consistency:** the last request polls with a retry budget instead of a fixed wait, so it passes as
  soon as the API reflects the change and fails with a clear message if it never does.
- **No credentials in the repo:** the account details come from environment variables; the HTML report masks
  the token.

## Run it

Needs Node.js 20 or later and a Bitly account (the free plan works). Create an access token under
Settings › Developer settings › API in Bitly, then:

```bash
npm install
export BITLY_ACCESS_TOKEN=your-token
export BITLY_USERNAME=your-bitly-login
export BITLY_EMAIL=your-bitly-email
npm test
```

The report is written to `newman/report.html`. Each run creates one short link in your account, which counts
toward the free plan's monthly limit.

To read the tests in Postman, import `postman/Bitly.postman_collection.json` and set the same values as
environment variables `access_token`, `username` and `email`, plus `baseUrl` = `https://api-ssl.bitly.com/v4`.

## CI

The GitHub Actions workflow checks that the collection and runner are valid on every push. It runs the full
suite against Bitly when the repository has `BITLY_ACCESS_TOKEN`, `BITLY_USERNAME` and `BITLY_EMAIL` set as
Actions secrets.

## Notes

Written in June 2023 against Newman 5 and updated in 2026 to Newman 6 with credentials read from the
environment.
