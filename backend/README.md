# InvoiceGuard Backend

FastAPI backend for InvoiceGuard.

## Local development

From the `backend` directory:

~~~powershell
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
python -m uvicorn app.main:app --reload
~~~

Health checks:

- http://127.0.0.1:8000/health
- http://127.0.0.1:8000/api/v1/health

API documentation:

- http://127.0.0.1:8000/api/v1/docs

## Tests

~~~powershell
pytest
~~~
