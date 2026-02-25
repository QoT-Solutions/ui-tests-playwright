# Test Data

## Customer portal login

The customer portal login tests are data-driven and read credentials from a JSON file.

### How to create your test data file

1. **Copy the example file:**
   - Copy `customer-portal.example.json` to `customer-portal.json`.

2. **Edit `customer-portal.json`** with your real test users. Each user must have:
   - `email` – login email
   - `password` – login password
   - `expectedDisplayName` – full name shown on the profile (used in assertions)

### Example structure

```json
{
  "users": [
    {
      "email": "user1@example.com",
      "password": "SecurePass1!",
      "expectedDisplayName": "John Doe"
    },
    {
      "email": "user2@example.com",
      "password": "SecurePass2!",
      "expectedDisplayName": "Jane Smith"
    }
  ]
}
```

- **`users`** – array of user objects; one test run is executed per user.
- Add or remove objects in `users` to run more or fewer data-driven tests.

### Security

- `customer-portal.json` is in `.gitignore` and should **not** be committed (it contains credentials).
- Commit only `customer-portal.example.json` as a template with placeholder values.
