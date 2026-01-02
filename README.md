# 🤖 AI Website Navigator

A full-stack application that uses AI to help users navigate websites intelligently. Ask questions about any website content and get smart, contextual answers with suggested sections to explore.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python web framework
- **Anthropic Claude API** - Advanced AI language model
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## ✨ Features

- 🤖 **Real-time AI Chat** - Powered by Claude AI
- 💬 **Intelligent Context Understanding** - AI reads and comprehends entire website
- 🎯 **Smart Section Detection** - Automatically identifies relevant sections
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Fast & Modern** - Built with latest technologies
- 🔄 **Seamless Integration** - Toggle between AI chat and full website
- 🎨 **Beautiful UI** - Gradient designs and smooth animations

## 📦 Project Structure

```
ai-website-navigator/
├── frontend/          # Next.js frontend
│   ├── src/
│   │   ├── app/      # Next.js pages
│   │   ├── components/
│   │   ├── lib/      # API client
│   │   └── types/    # TypeScript types
│   ├── package.json
│   └── README.md
│
├── backend/           # FastAPI backend
│   ├── main.py       # FastAPI application
│   ├── requirements.txt
│   └── README.md
│
└── README.md         # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Python 3.9+
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Add your Anthropic API key to `.env`:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

6. Run the server:
```bash
python main.py
```

Backend will run on: http://localhost:8000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create `.env.local` file:
```bash
cp .env.example .env.local
```

4. Run development server:
```bash
npm run dev
# or
yarn dev
```

Frontend will run on: http://localhost:3000

## 🎮 Usage

1. **Start the backend** first (on port 8000)
2. **Start the frontend** (on port 3000)
3. Open http://localhost:3000 in your browser
4. **Ask questions** about the website in the AI chat panel
5. **Click section suggestions** to view detailed content in modals
6. **Toggle the chat panel** with the button in the top-left corner

## 📝 Example Questions

Try asking:
- "What are your pricing plans?"
- "Tell me about your features"
- "How do I contact you?"
- "What's the difference between Professional and Enterprise plans?"
- "Do you offer a free trial?"
- "What integrations are available?"

## 🔧 Configuration

### Backend Configuration

Edit `backend/.env`:
```env
ANTHROPIC_API_KEY=your_api_key_here
```

### Frontend Configuration

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Endpoints

- `GET /` - Root endpoint
- `POST /api/chat` - Send chat messages
  ```json
  {
    "message": "What are your pricing plans?",
    "website_content": "..."
  }
  ```
- `GET /api/health` - Health check

## 🚢 Deployment

### Backend (FastAPI)

Deploy to:
- **Railway** - Zero-config deployment
- **Heroku** - Classic PaaS
- **AWS Lambda** - Serverless
- **DigitalOcean App Platform** - Simple deployment

### Frontend (Next.js)

Deploy to:
- **Vercel** - Optimal for Next.js (recommended)
- **Netlify** - JAMstack platform
- **AWS Amplify** - Full-stack deployment
- **DigitalOcean App Platform** - Container deployment

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Anthropic](https://www.anthropic.com/) for the Claude API
- [Next.js](https://nextjs.org/) for the amazing React framework
- [FastAPI](https://fastapi.tiangolo.com/) for the modern Python framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📧 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Built with ❤️ using Next.js, FastAPI, and Claude AI
