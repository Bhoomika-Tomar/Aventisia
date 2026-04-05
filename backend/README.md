# GitHub Cloud Connector

## ⚙️ Setup Instructions

1. Clone the repository
   git clone https://github.com/Bhoomika-Tomar/Aventisia
   
   cd Aventisia/backend

3. Install dependencies
   pip install -r requirements.txt

4. Create `.env` file inside backend folder
   Add your GitHub token:
   GITHUB_TOKEN=your_github_personal_access_token

---

## ▶️ How to Run the Project

Run the server:
uvicorn app.main:app --reload

Open in browser:
http://127.0.0.1:8000/docs

---

## 📡 API Endpoints

### 1. Get Repositories

GET /repos/{username}

### 2. Get Issues

GET /issues/{owner}/{repo}

### 3. Create Issue

POST /create-issue

Request Body:
{
"owner": "your-username",
"repo": "your-repo",
"title": "Issue Title",
"body": "Issue Description"
}
