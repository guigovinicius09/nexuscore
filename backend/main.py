from fastapi import FastAPI

app = FastAPI(title="NexusCore API", version="0.1.0")

@app.get("/")
def read_root():
    return {"status": "NexusCore Backend is running!"}