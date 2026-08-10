# Middleware Integration Examples

This folder contains sample middleware implementations for integrating the Feature Flag Management API with different Python web frameworks.

## Files

### fastapi_middleware_example.py
Demonstrates how to:
- Connect to the Feature Flag API.
- Load feature flags before processing each request.
- Store feature flags in `request.state.flags`.

### django_middleware_example.py
Demonstrates how to:
- Connect a Django application to the Feature Flag API.
- Load feature flags before each request.
- Store feature flags in `request.feature_flags`.

## Setup

1. Ensure the Feature Flag Management API is running.

2. Install the required dependency:

```bash
pip install requests
```

3. Update the API URL if required:

```python
FEATURE_FLAG_API = "http://127.0.0.1:8000"
```

4. Add the middleware to your application.

## Purpose

These examples show developers how to integrate the Feature Flag Management API into FastAPI and Django applications using middleware.