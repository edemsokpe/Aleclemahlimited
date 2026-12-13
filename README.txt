ALECLEMAH LIMITED - WEBSITE + BACKEND + ADMIN DASHBOARD
=======================================================
Website: HTML, CSS and vanilla JavaScript.
Backend: FastAPI + PostgreSQL.

FILES
-----
*.html          Website pages
style.css       Website stylesheet
script.js       Menu, home page videos and the contact form (sends to the API)
config.js       Backend address used by the website and the admin dashboard
admin/          Admin dashboard (login.html, index.html, admin.css, admin.js)
backend/        FastAPI app
assets/         Logo, photos and videos

CONTACT FORM + ADMIN DASHBOARD
------------------------------
Every contact form submission (name, email, phone, subject, message, plus time received, IP address
and browser) is saved in PostgreSQL and shown in the admin dashboard.

ONE-TIME SETUP (Windows; on macOS/Linux use "source venv/bin/activate")
1. Create the database in PostgreSQL:   CREATE DATABASE aleclemah;
2. Open a terminal in the backend folder:
      cd backend
      python -m venv venv
      venv\Scripts\activate
      pip install -r requirements.txt
3. Copy .env.example to .env and fill in:
      DATABASE_URL    your PostgreSQL user/password
      SECRET_KEY      python -c "import secrets; print(secrets.token_urlsafe(48))"
      ADMIN_USERNAME / ADMIN_PASSWORD   your first admin login (created on first start)

RUN
      cd backend
      venv\Scripts\activate
      uvicorn app.main:app --reload
   Website:          http://localhost:8000
   Admin dashboard:  http://localhost:8000/admin/
   API docs:         http://localhost:8000/docs

If you use a different port, e.g. --port 8001, change the addresses above to match.

ADD OR RESET AN ADMIN
      python create_admin.py

HOSTING THE WEBSITE SEPARATELY
   If the website files are hosted somewhere other than the FastAPI server, set window.API_BASE
   in config.js to the API address and add the website address to CORS_ORIGINS in backend/.env.
