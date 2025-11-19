from pydantic import BaseModel, EmailStr
from typing import Optional


# ---------------------------
#  User Registration Schema
# ---------------------------
class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str

    class Config:
        from_attributes = True  # replaces 'orm_mode' in Pydantic v2


# ---------------------------
#  User Login Schema
# ---------------------------
class UserLogin(BaseModel):
    email: EmailStr
    password: str

    class Config:
        from_attributes = True


# ---------------------------
#  Profile Creation / Update Schema
# ---------------------------
class UserProfile(BaseModel):
    user_id: int
    role: str

    # Student fields
    full_name: Optional[str] = None
    academic_year: Optional[str] = None
    course: Optional[str] = None
    phone_number: Optional[str] = None

    # Staff fields
    designation: Optional[str] = None
    department: Optional[str] = None
    experience: Optional[str] = None

    class Config:
        from_attributes = True
