# Admin Panel Documentation

## Features Implemented

### 1. **Admin Authentication (Protected Routes)**
- **Login Endpoint**: `/admin/login`
- **Credentials**:
  - Email: `omtaralekar0019@gmail.com`
  - Password: `192817@om`
- **Session Management**: Admin sessions are stored in MongoDB/in-memory with Bearer token authentication

### 2. **Dashboard Overview**
- **Real-time Statistics**:
  - Total Complaints Count
  - Pending Complaints
  - Resolved Complaints
  - High Priority Count
  
- **Department-wise Breakdown**: 
  - Visual cards showing complaint count by each department/category
  - Click on any department to filter complaints by that category
  - Percentage distribution of complaints

### 3. **Complaint Management**
- **Category-wise Grouping**: All complaints automatically grouped by department
- **Search Functionality**: Search by complaint ID, user name, or complaint text
- **Filter by Department**: Dropdown to view complaints by specific department
- **Status Update**: 
  - Available statuses: Pending, In Progress, Resolved, Rejected
  - Add admin notes while updating status
  - Real-time updates visible to users in their track page

### 4. **Complaint Details Display**
For each complaint, admin can see:
- Complaint ID
- User name & email
- Full complaint text (first line visible, expandable)
- Priority level (High/Medium/Low)
- Sentiment (Positive/Negative/Neutral)
- Current Status
- Creation date
- Last updated date (if modified by admin)
- Admin notes (if any)

### 5. **Admin Actions**
- **Update Status**: Click "Update Status" button to open modal dialog
- **Add Notes**: Add admin notes explaining the action taken
- **Refresh Data**: Dashboard automatically refreshes after status update
- **Logout**: Secure logout option in top-right corner

### 6. **Security Features**
- ✅ Protected routes (cannot access without admin login)
- ✅ Bearer token-based authentication
- ✅ Session verification on every request
- ✅ Automatic redirect to login if session expires
- ✅ Only valid admin credentials accepted

### 7. **Cool Additional Features** 
- **Department Click Navigation**: Click on any department card to instantly filter complaints
- **Color-coded Status Badges**: Different colors for different statuses (green for resolved, red for rejected, etc.)
- **Real-time Sync**: Updates sync across user's track page in real-time
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Loading States**: Shows loading animation while fetching data
- **Error Handling**: User-friendly error messages
- **Dashboard Stats**: Quick overview of critical metrics (4-card stat grid)

## API Endpoints (Backend)

### Admin Endpoints
```
POST /admin/login
GET /admin/complaints (with Authorization header)
GET /admin/complaints?department=<name> (filter by department)
PUT /admin/complaints/<complaint_id>/status (update status + notes)
GET /admin/stats (dashboard statistics)
```

### User Endpoints (Existing)
```
POST /submit (submit complaint, now includes user_email)
GET /complaints/user/<email> (user's complaints only)
GET /track/<complaint_id> (track specific complaint)
```

## Frontend Routes

```
/admin-login           → Admin Login Page
/admin-dashboard       → Admin Dashboard (Protected)
/admin                 → Admin Dashboard (Protected)
/dashboard            → User Dashboard (Protected)
```

## Database Schema Updates

### complaints collection / complaints.json
- `id`: UUID
- `text`: Complaint text
- `user_name`: User's name
- `user_email`: User's email (NEW)
- `department`: Auto-predicted department
- `status`: Current status (Pending, In Progress, Resolved, Rejected)
- `priority`: Auto-predicted (High/Medium/Low)
- `sentiment`: Auto-predicted (Negative/Positive/Neutral)
- `created_at`: ISO timestamp
- `admin_notes`: Notes from admin (NEW)
- `updated_at`: Last update timestamp (NEW)
- `updated_by_admin`: Boolean flag (NEW)

### admin_sessions collection (NEW)
- `session_id`: Unique session token
- `email`: Admin email
- `created_at`: Session creation timestamp

## How to Use

### For Admin
1. Navigate to `/admin-login`
2. Enter credentials:
   - Email: `omtaralekar0019@gmail.com`
   - Password: `192817@om`
3. Access the dashboard to:
   - View all complaints grouped by department
   - Search and filter complaints
   - Update complaint status with notes
4. Click logout to exit

### For Users
1. Submit complaints through the complaint form
2. Dashboard shows only their own complaints
3. Track page shows updated status in real-time when admin updates
4. Can see admin notes if any were added

## Status Update Flow
1. User submits complaint → Status = "Pending"
2. Admin updates to "In Progress" → User sees updated status
3. Admin updates to "Resolved" + adds notes → User sees status + notes
4. Timeline is tracked with updated_at timestamp
