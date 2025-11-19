from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from backend_fastapi import models, schemas
from backend_fastapi.database import engine, get_db

# Create all tables
models.Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(title="Coaching Management API", version="1.0.0")

# ✅ Allow requests from your React frontend
origins = [
    "http://localhost:5173",   # React (Vite)
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://localhost:5174",       # ✅ Add this
    "http://127.0.0.1:5174",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ======================================================
# 🚀 ROUTES START HERE
# ======================================================

# ---------------------------
# 🧩 Register User
# ---------------------------
@app.post("/register")
def register_user(user: schemas.UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.User(
        name=user.name,
        email=user.email,
        password=user.password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User registered successfully", "user_id": new_user.id}


# ---------------------------
# 🧠 Complete / Update Profile
# ---------------------------
# @app.post("/complete-profile")
# def complete_profile(profile: schemas.UserProfile, db: Session = Depends(get_db)):
#     user = db.query(models.User).filter(models.User.id == profile.user_id).first()
#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")

#     existing_profile = db.query(models.Profile).filter(models.Profile.user_id == profile.user_id).first()

#     if existing_profile:
#         # Update existing profile
#         for key, value in profile.dict(exclude_unset=True).items():
#             setattr(existing_profile, key, value)
#         db.commit()
#         db.refresh(existing_profile)
#         return {"message": "Profile updated successfully"}

#     # ✅ Create a new profile
#     new_profile = models.Profile(
#         user_id=profile.user_id,
#         role=profile.role,
#         course=profile.course,
#         # batch=profile.batch,
#         academic_year=profile.academic_year,
#         # subject=profile.subject,
#         designation=profile.designation,
#         experience=profile.experience,
#         phone_number=profile.phone_number   # ✅ added new field
#     )
#     db.add(new_profile)
#     db.commit()
#     db.refresh(new_profile)
#     return {"message": "Profile completed successfully"}

@app.post("/complete-profile")
def complete_profile(profile: schemas.UserProfile, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == profile.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    existing_profile = db.query(models.Profile).filter(models.Profile.user_id == profile.user_id).first()

    if existing_profile:
        # Update profile
        for key, value in profile.dict(exclude_unset=True).items():
            setattr(existing_profile, key, value)
        db.commit()
        db.refresh(existing_profile)
        return {"message": "Profile updated successfully"}

    # Create profile
    new_profile = models.Profile(
        user_id=profile.user_id,
        role=profile.role,
        full_name=profile.full_name,
        academic_year=profile.academic_year,
        course=profile.course,
        phone_number=profile.phone_number,
        designation=profile.designation,
        department=profile.department,
        experience=profile.experience
    )

    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)

    return {"message": "Profile completed successfully"}






# ---------------------------
# 🔐 Login User
# ---------------------------
@app.post("/login")
def login_user(request: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == request.email).first()

    if not user or user.password != request.password:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    profile = db.query(models.Profile).filter(models.Profile.user_id == user.id).first()

    if profile:
        return {
            "message": "Login successful",
            "user_id": user.id,
            "name": user.name,
            "email": user.email,
            "profile_completed": True,
            "role": profile.role
        }
    else:
        return {
            "message": "Login successful",
            "user_id": user.id,
            "name": user.name,
            "email": user.email,
            "profile_completed": False
        }




# ---------------------------
# 👤 Fetch User Profile (Optional)
# ---------------------------
@app.get("/profile/{user_id}")
def get_user_profile(user_id: int, db: Session = Depends(get_db)):
    profile = db.query(models.Profile).filter(models.Profile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile


# GEt Student data in teacher that studentLIST

@app.get("/students")
def get_students(db: Session = Depends(get_db)):
    students = db.query(models.Profile).filter(models.Profile.role == "student").all()
    return students