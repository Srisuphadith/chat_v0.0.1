from fastapi import Response
from ..config import ACCESS_TOKEN_EXPIRE_MINUTES,REFRESH_TOKEN_EXPIRE_DAYS

def set_token(response:Response,
              access_token:str):
    # set cookie with jwt token
    # response.set_cookie(
    #     key="refresh_token",
    #     value=raw_refresh_token,
    #     httponly=True,
    #     secure=False,
    #     samesite="lax",
    #     max_age=60 * 60 * 24 * REFRESH_TOKEN_EXPIRE_DAYS
    # )
    # set cookie with jwt token
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=60 * ACCESS_TOKEN_EXPIRE_MINUTES
    )
def unset_token(response:Response):
    # response.delete_cookie(
    #     key="refresh_token",
    #     httponly=True,
    #     samesite="lax",
    #     secure=False  # production → True
    # )
    response.delete_cookie(
        key="access_token",
        httponly=True,
        samesite="lax",
        secure=False  # production → True
    )