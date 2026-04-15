# Using an official Python image, slim version.
FROM python:3.13-slim

# Set the working directory inside the container
WORKDIR /app

# Copy only the requirements file first (helps with Docker cache)
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend code to the container
COPY . .

# Expose the port that the FastAPI will run on
EXPOSE 8000

# Command to run the application with Uvicorn (with --reload for dev environment)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]