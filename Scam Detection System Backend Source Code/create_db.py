# Create a new file called create_db.py and run it once

from database import Base, engine
Base.metadata.create_all(bind=engine)
print("✅ Database recreated successfully.")
