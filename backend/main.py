from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers import meetings, transcripts, action_items
import seed as seeder

Base.metadata.create_all(bind=engine)
seeder.seed()

app = FastAPI(
    title="Fireflies Clone API",
    description="REST API for the Fireflies.ai meeting intelligence platform clone",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meetings.router)
app.include_router(transcripts.router)
app.include_router(action_items.router)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "fireflies-clone-api"}
