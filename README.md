# InvoiceGuard

Automated Purchase Order, Invoice Verification and Payment Approval System.

## Planned technology stack

- FastAPI backend
- React and TypeScript frontend
- SQLite database
- n8n workflow automation
- Mailpit email testing
- Docker Compose for local supporting services

> InvoiceGuard is a portfolio and demonstration project. It uses synthetic data and simulated payments only.

## Local supporting services

InvoiceGuard uses Docker Compose to run:

- n8n at http://localhost:5678
- Mailpit web interface at http://localhost:8025
- Mailpit SMTP at localhost:1025

Create the local environment file before starting the services:

~~~powershell
Copy-Item .env.example .env
~~~

Replace every placeholder secret in `.env` with a strong local value. Never commit `.env`.

Start the services:

~~~powershell
docker compose up -d
~~~

Check their status:

~~~powershell
docker compose ps
~~~

Stop the services without deleting their stored data:

~~~powershell
docker compose down
~~~

Do not use `docker compose down -v` unless you intentionally want to delete local n8n workflows, n8n credentials and captured Mailpit messages.
