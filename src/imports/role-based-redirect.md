once a user logs in as faculty / student / club lead / admin, they should stay in that role’s area and not get redirected to the admin view every time.

What’s going wrong (conceptually)
After login, your app is probably:

Always redirecting to one common route (like /admin or /dashboard), or

Using a shared component that always loads the admin view instead of checking the current user’s role.

You may not be storing the logged‑in user’s role in the session/token properly, or not checking it before rendering the page.

What you should do
Store role at login

When the user logs in, fetch their role from the database: admin, faculty, club_lead, student.

Save it in session / JWT (e.g., session.user.role = "faculty").

Redirect based on role once

After successful login, redirect like:

admin → /admin/dashboard

faculty → /faculty/dashboard

club_lead → /club/dashboard

student → /student/dashboard

This pattern is common in multi‑role apps.

Guard each area by role

For every route, check role from session/token:

If role ≠ required role, redirect to their own dashboard, not admin.

Example:

If a student tries to open /admin/*, send them back to /student/dashboard.

Do not switch role after login

A logged‑in user should have a fixed role for that session.

Don’t overwrite their role with some global “admin” default.

How it should behave for your system
Admin: Logs in → stays on admin screens (resource, user master data).

Faculty: Logs in → sees only faculty pages: slot approvals, event details, permissions.

Club Lead: Logs in → sees slot booking, event creation, permission status, participants.

Student: Logs in → sees event list, payment/QR, registration, certificate download.