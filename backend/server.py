from fastapi import FastAPI, HTTPException, Header 
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from backend.database import engine, Base
from backend.models import User
from pydantic import BaseModel
from sqlalchemy.orm import Session
from backend.auth import password_hash
import os 
from dotenv import load_dotenv
import jwt

load_dotenv()

app = FastAPI()

SECRET_KEY = os.getenv("SECRET_KEY")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {"message": "Backend is working!"}

@app.get("/db-test")
def db_test():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        return {"database": result.scalar()}

class RegisterRequest(BaseModel):
    email: str
    password: str


@app.post("/register")
def register_user(user: RegisterRequest):
    with Session(engine) as session:

        existing_user = session.query(User).filter(
            User.email == user.email
        ).first()

        if existing_user:
            raise HTTPException(
                status_code=400,
                detail="An account with that email already exists."
            )

        hashed_password = password_hash.hash(user.password)

        new_user = User(
            email=user.email,
            password=hashed_password
        )

        session.add(new_user)
        session.commit()

        return {"message": "Account created successfully!"}

class LoginRequest(BaseModel):
        email: str
        password: str

@app.post("/login")
def login_user(user: LoginRequest):
        with Session(engine) as session:
            existing_user = session.query(User).filter(
                User.email == user.email
            ).first()

            if not existing_user:
                raise HTTPException(
                    status_code=401,
                    detail="Account not found."
                )
            password_correct = password_hash.verify(
                user.password, 
                existing_user.password
                )

            if not password_correct:
                raise HTTPException(
                    status_code=401,
                    detail="Incorrect password."
                )

            token = jwt.encode(
                {"user_id": existing_user.id},
                SECRET_KEY,
                algorithm="HS256"
            )

            return {"message": "Login successful!", 
                    "token": token
                    }

@app.get("/me")
def get_current_user(authorization: str = Header(None)):

    if not authorization:
        raise HTTPException(
            status_code=401,
            detail="Not logged in."
            )

    token = authorization.replace("Bearer ", "")  # Remove "Bearer " prefix if present

    try:
        payload = jwt.decode(
            token, 
            SECRET_KEY, 
            algorithms=["HS256"]
        )
        
        user_id = payload["user_id"]

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Invalid token."
        )

    with Session(engine) as session:
        user = session.query(User).filter(
            User.id == user_id
        ).first()

        if not user:
            raise HTTPException(
                status_code=404,
                detail="User not found."
            )

        return {
            "id": user.id,
            "email": user.email
            }