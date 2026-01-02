from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import anthropic
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Website Navigator API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Anthropic client
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))


class ChatRequest(BaseModel):
    message: str
    website_content: str


class ChatResponse(BaseModel):
    response: str
    sections: List[str]


class WebsiteSection(BaseModel):
    id: str
    title: str
    content: str


@app.get("/")
async def root():
    return {"message": "AI Website Navigator API", "status": "running"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Process user question about website content using Claude AI
    """
    try:
        # Create the prompt for Claude
        prompt = f"""You are a helpful AI assistant for a website. The user is asking a question about the website content below.

{request.website_content}

User Question: {request.message}

Please provide a helpful, concise answer based on the website content. If the question relates to specific sections (like pricing, features, about, services, or contact), mention which sections are relevant at the end of your response using the format: [SECTIONS: section1, section2]

Keep your response friendly, informative, and well-formatted with clear paragraphs."""

        # Call Claude API
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=1000,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        # Extract response text
        response_text = message.content[0].text

        # Extract sections from response
        sections = []
        if "[SECTIONS:" in response_text:
            start = response_text.find("[SECTIONS:")
            end = response_text.find("]", start)
            if end != -1:
                sections_str = response_text[start + 10:end].strip()
                sections = [s.strip() for s in sections_str.split(",")]
                # Remove the sections marker from response
                response_text = response_text[:start].strip()

        return ChatResponse(
            response=response_text,
            sections=sections
        )

    except anthropic.APIError as e:
        raise HTTPException(status_code=500, detail=f"Anthropic API error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "api_key_configured": bool(os.getenv("ANTHROPIC_API_KEY"))
    }


# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="0.0.0.0", port=8000)
