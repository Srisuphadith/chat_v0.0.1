from fastapi import FastAPI,Request
from fastapi.middleware.cors import CORSMiddleware

from slowapi.middleware import SlowAPIMiddleware
from slowapi.errors import RateLimitExceeded
from slowapi import _rate_limit_exceeded_handler
from .routers import auth,relation
from .utils.limiter import limiter

import os
ALLOW_ORIGIN_URL = os.getenv("ALLOW_ORIGIN_URL")

app = FastAPI()

app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)
app.add_middleware(SlowAPIMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ALLOW_ORIGIN_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)
app.include_router(relation.router)
# app.include_router(project.router)
# app.include_router(task.router)
# app.include_router(sub_task.router)