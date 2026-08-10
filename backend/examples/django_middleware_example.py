"""
Django Middleware Integration Example
-------------------------------------

This example demonstrates how a Django application
can integrate with the Feature Flag Management API.

Author: Nandini Domana
"""

import requests

FEATURE_FLAG_API = "http://127.0.0.1:8000"


class FeatureFlagMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):

        try:
            response = requests.get(
                f"{FEATURE_FLAG_API}/feature-flags"
            )

            if response.status_code == 200:
                request.feature_flags = response.json()
            else:
                request.feature_flags = []

        except Exception:
            request.feature_flags = []

        response = self.get_response(request)
        return response