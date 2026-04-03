import httpx
from app.config import BASE_URL, HEADERS

async def get_repositories(username: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{BASE_URL}/users/{username}/repos", headers=HEADERS)
        
        if response.status_code != 200:
            raise Exception(response.json())
        
        return response.json()


async def get_issues(owner: str, repo: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{BASE_URL}/repos/{owner}/{repo}/issues", headers=HEADERS)
        
        if response.status_code != 200:
            raise Exception(response.json())
        
        return response.json()


async def create_issue(owner: str, repo: str, title: str, body: str):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{BASE_URL}/repos/{owner}/{repo}/issues",
            headers=HEADERS,
            json={
                "title": title,
                "body": body
            }
        )

        if response.status_code != 201:
            raise Exception(response.json())

        return response.json()