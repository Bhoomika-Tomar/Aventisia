from fastapi import APIRouter, HTTPException
from app.services.github_service import get_repositories, get_issues, create_issue
from app.schemas.issue_schema import IssueCreate

router = APIRouter()

@router.get("/repos/{username}")
async def fetch_repos(username: str):
    try:
        return await get_repositories(username)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/issues/{owner}/{repo}")
async def fetch_issues(owner: str, repo: str):
    try:
        return await get_issues(owner, repo)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/create-issue")
async def create_new_issue(issue: IssueCreate):
    try:
        return await create_issue(issue.owner, issue.repo, issue.title, issue.body)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))