from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime

#User Create
class UserIn(BaseModel):
    name: str
    email: EmailStr
    password: str
    seat_no: str

class UserOut(BaseModel):
    id: int
    name: str
    created_at: datetime
    seat_no: str


#Getting User
class GetUser(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime
    seat_no: str


#User Delete
class DeleteUser(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: EmailStr
    seat_no: str


#User Update
class UpdateOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: EmailStr
    created_at: datetime
    seat_no: str

class UpdateIn(BaseModel):
    seat_no: str


#Token Data
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    id: Optional[int] = None