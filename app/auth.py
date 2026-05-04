import sqlite3
import hashlib
import uuid 

DB_PATH = "data/user.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)

    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (

        id TEXT PRIMARY KEY,
        username TEXT UNIQUE,
        password TEXT,
        role TEXT
    )

""")
    conn.commit()
    conn.close()

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()


def create_user(username, password, role="user"):

    conn = sqlite3.connect(DB_PATH)

    cursor = conn.cursor()

    user_id = str(uuid.uuid4())

    hashed_pw = hash_password(password)

    cursor.execute("""

    INSERT INTO users (id, username, password, role)

    VALUES (?, ?, ?, ?)

    """, (user_id, username, hashed_pw, role))

    conn.commit()

    conn.close()

    return user_id



def authenticate_user(username, password):

    conn = sqlite3.connect(DB_PATH)

    cursor = conn.cursor()

    hashed_pw = hash_password(password)

    cursor.execute("""

    SELECT id, role FROM users

    WHERE username=? AND password=?

    """, (username, hashed_pw))

    result = cursor.fetchone()

    conn.close()

    return result


# simple token store (memory)
tokens = {}


def create_token(user_id, role):

    token = str(uuid.uuid4())

    tokens[token] = {

        "user_id": user_id,
        "role": role

    }

    return token


def verify_token(token):

    return tokens.get(token)