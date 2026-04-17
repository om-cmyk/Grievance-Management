# Admin Panel - Quick Start Guide

## Testing the Admin Panel

### Step 1: Start the Backend
```bash
cd grievance-backend
.venv/Scripts/Activate.ps1  # or source venv/bin/activate on Linux
python app.py
```
Server runs on: `http://localhost:5000`

### Step 2: Start the Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Step 3: Access Admin Panel
1. Go to `http://localhost:5173/admin-login`
2. Login with:
   - **Email**: `omtaralekar0019@gmail.com`
   - **Password**: `192817@om`

## Admin Features

### 🎯 Dashboard Statistics
- **Total Complaints**: Count of all complaints
- **Pending**: Complaints awaiting action
- **Resolved**: Successfully resolved complaints
- **High Priority**: Urgent complaints needing attention

### 📊 Department-wise View
- Click on any department card to filter complaints
- See percentage distribution of complaints
- Visual breakdown of workload by department

### 🔍 Search & Filter
- **Search by**: Complaint ID, User Name, or Complaint Text
- **Filter by Department**: Dropdown to select specific departments
- **Real-time filtering**: Results update instantly

### ✏️ Status Update
1. Click "Update Status" button on any complaint
2. Select new status: **Pending → In Progress → Resolved/Rejected**
3. Add admin notes explaining the action
4. Save changes
5. User sees updated status immediately

## Complaint Card Details

Each complaint shows:
```
┌─────────────────────────────────────────┐
│ ID: GRV-2024-001...                     │
│ User: John Doe (john@email.com)         │
├─────────────────────────────────────────┤
│ Complaint: "Issue description..."       │
│ [High Priority] [Negative Sentiment]    │
├─────────────────────────────────────────┤
│ Status: [In Progress]      Date: 04/14  │
│ Updated: 04/14 (if modified)            │
├─────────────────────────────────────────┤
│ Admin Notes: "Working on this..."       │
├─────────────────────────────────────────┤
│ [Update Status]                         │
└─────────────────────────────────────────┘
```

## API Endpoints Reference

### Admin Authentication
```bash
POST http://localhost:5000/admin/login
Content-Type: application/json

{
  "email": "omtaralekar0019@gmail.com",
  "password": "192817@om"
}
```

### Get All Complaints (Grouped by Department)
```bash
GET http://localhost:5000/admin/complaints
Headers:
  Authorization: Bearer <admin_session_id>
```

### Get Complaints by Department
```bash
GET http://localhost:5000/admin/complaints?department=Healthcare
Headers:
  Authorization: Bearer <admin_session_id>
```

### Update Complaint Status
```bash
PUT http://localhost:5000/admin/complaints/<complaint_id>/status
Headers:
  Authorization: Bearer <admin_session_id>
  Content-Type: application/json

{
  "status": "In Progress",
  "notes": "Forwarding to relevant department"
}
```

### Get Dashboard Statistics
```bash
GET http://localhost:5000/admin/stats
Headers:
  Authorization: Bearer <admin_session_id>
```

## Response Format - Statistics

```json
{
  "total_complaints": 42,
  "pending": 15,
  "in_progress": 12,
  "resolved": 14,
  "rejected": 1,
  "high_priority": 8,
  "negative_sentiment": 18,
  "departments": {
    "Healthcare": 12,
    "Roads": 10,
    "Water Supply": 8,
    "Electricity": 9,
    "Sanitation": 3
  }
}
```

## Troubleshooting

### Admin Login Shows "Invalid Credentials"
- ✓ Verify email: `omtaralekar0019@gmail.com` (case-sensitive)
- ✓ Verify password: `192817@om`
- ✓ Backend is running on `localhost:5000`

### Complaints Not Loading
- ✓ Check if backend is running
- ✓ Check admin session is valid
- ✓ Try refreshing the page

### Status Update Failed
- ✓ Valid statuses only: Pending, In Progress, Resolved, Rejected
- ✓ Check authorization header
- ✓ Verify complaint ID exists

### Cannot Access Admin Dashboard
- ✓ Must login first at `/admin-login`
- ✓ Session expires if closed browser
- ✓ Check localStorage for `admin_session_id`

## Files Modified/Created

### Backend
- ✅ `app.py` - Added admin endpoints
- ✅ `database/db.py` - Added new functions for department filtering and status updates

### Frontend
- ✅ `src/app/pages/AdminLoginPage.tsx` - New admin login page
- ✅ `src/app/pages/AdminDashboard.tsx` - Completely redesigned with real data
- ✅ `src/app/components/ProtectedRoute.tsx` - Route protection component
- ✅ `src/app/routes.tsx` - Updated routing with protected routes

## Next Steps (Optional Enhancements)

- [ ] Add export complaints to CSV
- [ ] Add assignment of complaints to departments
- [ ] Add email notifications to users
- [ ] Add analytics graphs (Recharts)
- [ ] Add bulk status update
- [ ] Add admin activity logs
