from .. import models, schemas, utils, oauth2
from fastapi import FastAPI, Response, status, HTTPException, Depends, APIRouter
from sqlalchemy.orm import Session
from ..database import engine, get_db
from sqlalchemy.exc import IntegrityError


router = APIRouter(
    prefix= "/users",
    tags= ['Users']
)

@router.post("/", status_code = status.HTTP_201_CREATED, response_model = schemas.UserOut)
def create_user(user: schemas.UserIn, db: Session = Depends(get_db)):
    hashed_password = utils.hash(user.password)
    user.password = hashed_password

    new_user = models.User(**user.model_dump())

    try:
        db.add(new_user)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="Seat or email already taken")
    db.refresh(new_user)
    return new_user

@router.get("/{id}", response_model = schemas.GetUser)
def get_user(id: int, db: Session = Depends(get_db), current_user: models.User = Depends(oauth2.get_user)):
    user = db.query(models.User).filter(models.User.id == id).first()

    if not user:
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = f"User with id: {id} not found")

    if user.id != current_user.id:
        raise HTTPException(status_code = status.HTTP_403_FORBIDDEN, detail = "Invalid Credentials")
    

    return user


@router.delete("/{id}", response_model=schemas.DeleteUser)
def delete_user(id: int, db: Session = Depends(get_db), current_user: models.User = Depends(oauth2.get_user)):
    user = db.query(models.User).filter(models.User.id == id).first()

    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail=f"User with id: {id} not found")

    if user.id != current_user.id:
        raise HTTPException(status_code = status.HTTP_403_FORBIDDEN, detail = "Invalid Credentials")

    deleted_user = schemas.DeleteUser.model_validate(user)

    db.delete(user)
    db.commit()
    return deleted_user


@router.put("/{seat_no}", response_model = schemas.UpdateOut)
def update_user(seat_no: str, updated: schemas.UpdateIn, db: Session = Depends(get_db),
                 current_user: models.User = Depends(oauth2.get_user)):
    
    db_user = db.query(models.User).filter(models.User.seat_no == seat_no).first()

    if not db_user:
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = f"User with seat number: {seat_no} not found")

    if db_user.id != current_user.id:
        raise HTTPException(status_code = status.HTTP_403_FORBIDDEN, detail = "Invalid Credentials")
    
    db_user.seat_no = updated.seat_no

    try:
        db.commit()
    
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="Seat already taken")

    db.refresh(db_user)
    return db_user