from sqlalchemy import Column, Integer, String, ForeignKey
from backend_fastapi.database import Base
from sqlalchemy.orm import relationship

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)
    profile = relationship("Profile", back_populates="user", uselist=False)

class Profile(Base):
    __tablename__ = "profiles"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    role = Column(String, nullable=False)

    # Student fields
    full_name = Column(String, nullable=True)
    academic_year = Column(String, nullable=True)
    course = Column(String, nullable=True)
    phone_number = Column(String, nullable=True)

    # Staff fields
    designation = Column(String, nullable=True)
    department = Column(String, nullable=True)
    experience = Column(String, nullable=True)

    user = relationship("User", back_populates="profile")
