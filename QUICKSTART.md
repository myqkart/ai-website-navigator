# 🚀 Quick Start Guide

Get up and running in 5 minutes!

## Step 1: Get Your API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy it (you'll need it in Step 3)

## Step 2: Run Setup Script

### On Mac/Linux:
```bash
chmod +x setup.sh
./setup.sh
```

### On Windows:
```bash
# Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env

# Frontend
cd ../frontend
npm install
copy .env.example .env.local
```

## Step 3: Add Your API Key

Edit `backend/.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

## Step 4: Start Backend

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

## Step 5: Start Frontend (New Terminal)

```bash
cd frontend
npm run dev
```

You should see:
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
```

## Step 6: Open Your Browser

Visit: **http://localhost:3000**

## 🎉 You're Done!

Try asking:
- "What are your pricing plans?"
- "Tell me about your features"
- "How do I contact you?"

## 🐛 Troubleshooting

### Backend won't start
- Check if port 8000 is already in use
- Verify your API key is correct in `backend/.env`
- Make sure virtual environment is activated

### Frontend won't start
- Check if port 3000 is already in use
- Try deleting `node_modules` and running `npm install` again
- Make sure backend is running first

### AI not responding
- Check backend console for errors
- Verify backend is running on http://localhost:8000
- Check if `NEXT_PUBLIC_API_URL` in frontend/.env.local is correct
- Verify your Anthropic API key is valid

## 📚 Need More Help?

Check the main README.md for detailed documentation.
