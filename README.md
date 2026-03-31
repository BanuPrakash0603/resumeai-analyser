# ResumeAI — AI-Powered Resume SaaS

> A production-grade SaaS for AI resume optimization, ATS analysis, and interview conversion.

## Stack

- **Frontend**: React (CRA), plain CSS (no external UI lib), Google Fonts
- **Backend**: Flask + Stripe + flask-cors
- **Payments**: Stripe Subscriptions (monthly + yearly)
- **Deploy**: AWS EC2 (backend) + S3/CloudFront or Amplify (frontend)

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm start          # dev server on :3000
npm run build      # production build → /build
```

### Backend
```bash
cd backend
pip install flask flask-cors stripe
export STRIPE_SECRET_KEY=sk_test_...
export STRIPE_WEBHOOK_SECRET=whsec_...
export FRONTEND_URL=http://localhost:3000
python app.py
```

## AWS Free Tier Deployment

### Backend (EC2 t2.micro)
```bash
# On EC2 instance:
sudo apt update && sudo apt install python3-pip nginx -y
pip3 install flask flask-cors stripe gunicorn
gunicorn -w 2 -b 127.0.0.1:5000 app:app
# Configure nginx reverse proxy to :5000
```

### Frontend (S3 + CloudFront)
```bash
npm run build
aws s3 sync build/ s3://your-bucket --delete
# Set bucket for static hosting, CloudFront for HTTPS
```

## Environment Variables

| Variable | Description |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `FRONTEND_URL` | Frontend origin for CORS + Stripe redirects |
| `PORT` | Backend port (default: 5000) |
| `FLASK_ENV` | `development` enables debug mode |

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/create-checkout-session` | Create Stripe checkout (`{"plan":"pro_monthly"}`) |
| POST | `/webhook` | Stripe webhook handler |
