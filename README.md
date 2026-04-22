# E-Wallet Transaction System

Full-stack credit transfer app built with
Django REST Framework + React.

## Key Concepts
- transaction.atomic → prevents money loss on crash
- Balance validation → before any DB write
- ForeignKey → links sender/receiver to Transaction

## Features
- View all user balances
- Transfer credits between users
- Insufficient balance error handling
- Transaction history per user

## Tech Stack
| Layer    | Technology       |
|----------|-----------------|
| Backend  | Django + DRF     |
| Frontend | React + Axios    |
| Database | SQLite (dev)     |

## Run Backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed
python manage.py runserver

## Run Frontend
npm install
npm start

## API Endpoints
GET  /api/users/
POST /api/transfer/
GET  /api/history/<user_id>/

## Data Flow
User fills form → POST /api/transfer/
→ Django validates balance
→ transaction.atomic deducts + adds
→ React shows new balances