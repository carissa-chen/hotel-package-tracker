# Nishanth Mahendran

**Team:** Group 15  
**Feature:** Shared cloud database on MongoDB Atlas ([#11](https://github.com/carissa-chen/hotel-package-tracker/issues/11))

## My Risks

I own the two risks below the team cutoff in the risk register.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure |
|---|---|---|---:|---:|---:|---:|
| R-NM-05 | Given that the connection string holds the database password and four people will paste it into a local `.env` file beside a public repository, then there is concern that it is committed, which forces a new password for everyone and a cleanup of the Git history. | Technical | 0.3 | 2 | 1.5 | 0.45 |
| R-NM-06 | Given that the feature makes the front desk depend on an internet connection and an outside service, then there is concern that staff cannot log or look up packages during an outage, which the local database did not have. | Business | 0.2 | 2 | 1 | 0.2 |

## RMMM Plans

### R-NM-05: Connection string accidentally committed

- **Owner:** Nishanth Mahendran
- **Response:** Mitigate
- **Mitigation:** Add `.env` to `.gitignore`, provide an `.env.example` file with only a placeholder value, and remind the team never to commit the real connection string.
- **Monitoring/Trigger:** A tracked file or commit contains a MongoDB connection string with a password.
- **Management:** Immediately rotate the MongoDB password, remove the secret from the affected files, notify the team, and clean the Git history if necessary.
- **Status:** Watching

### R-NM-06: Atlas outage or internet failure

- **Owner:** Nishanth Mahendran
- **Response:** Accept
- **Mitigation:** Keep the existing local MongoDB fallback so the application can still run during an Atlas outage or internet failure.
- **Monitoring/Trigger:** MongoDB Atlas is unavailable or the application cannot connect during a work session.
- **Management:** Use the local MongoDB fallback, record the outage, and reconnect to Atlas when the service becomes available.
- **Status:** Watching