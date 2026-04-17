#!/usr/bin/env python3
"""
Test script for Admin Login
Run this to verify admin credentials work
"""

import requests
import json

BACKEND_URL = "http://localhost:5000"

# Admin credentials
ADMIN_CREDS = {
    "email": "omtaralekar0019@gmail.com",
    "password": "192817@om"
}

print("=" * 60)
print("ADMIN LOGIN TEST")
print("=" * 60)

# Test 1: Check backend is running
print("\n1️⃣ Checking if backend is running...")
try:
    response = requests.get(f"{BACKEND_URL}/")
    print(f"✅ Backend is running: {response.text}")
except Exception as e:
    print(f"❌ Backend not running: {e}")
    print("   Please start the backend with: python app.py")
    exit(1)

# Test 2: Test admin login
print("\n2️⃣ Testing admin login with credentials:")
print(f"   Email: {ADMIN_CREDS['email']}")
print(f"   Password: {ADMIN_CREDS['password']}")

try:
    response = requests.post(
        f"{BACKEND_URL}/admin/login",
        json=ADMIN_CREDS,
        headers={"Content-Type": "application/json"}
    )
    
    result = response.json()
    
    if response.status_code == 200:
        print(f"\n✅ LOGIN SUCCESSFUL!")
        print(f"   Session ID: {result['session_id']}")
        print(f"   Admin Email: {result['admin']['email']}")
        
        # Test 3: Verify session works
        print("\n3️⃣ Testing admin stats endpoint with session...")
        headers = {"Authorization": f"Bearer {result['session_id']}"}
        
        stats_response = requests.get(
            f"{BACKEND_URL}/admin/stats",
            headers=headers
        )
        
        if stats_response.status_code == 200:
            stats = stats_response.json()
            print(f"✅ Stats retrieved successfully!")
            print(f"   Total Complaints: {stats['total_complaints']}")
            print(f"   Pending: {stats['pending']}")
            print(f"   Resolved: {stats['resolved']}")
        else:
            print(f"❌ Stats error: {stats_response.json()}")
    else:
        print(f"❌ LOGIN FAILED!")
        print(f"   Status: {response.status_code}")
        print(f"   Error: {result['error']}")
        print(f"\n   Double-check your credentials:")
        print(f"   Email: omtaralekar0019@gmail.com")
        print(f"   Password: 192817@om")

except Exception as e:
    print(f"❌ Connection error: {e}")
    print("\n   Troubleshooting:")
    print("   1. Make sure backend is running: python app.py")
    print("   2. Check backend is on localhost:5000")
    print("   3. Check CORS is enabled")

print("\n" + "=" * 60)
