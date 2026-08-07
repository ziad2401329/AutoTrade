# Deployment Setup

This project uses a backend Express app in `backend/` and a root `package.json` to allow deployment platforms to install dependencies and start the service.

## Environment Variables

- `PORT`
- `MONGO_URI`
- `SESSION_SECRET`
- `JWT_SECRET`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

## Deploy Options

### Render
1. Create a new Web Service.
2. Connect the GitHub repo.
3. Set the root directory to `fixed`.
4. Set `Build Command`: `npm install`
5. Set `Start Command`: `npm start`
6. Add environment variables.

### Railway
1. Create a new project and connect GitHub.
2. Set root to `fixed`.
3. Set service start command: `npm start`.
4. Add environment variables.

### Docker
Use the included `Dockerfile`.

```bash
docker build -t autotrade .
docker run -p 3000:3000 -e PORT=3000 -e MONGO_URI="..." -e SESSION_SECRET="..." -e JWT_SECRET="..." -e ADMIN_USERNAME="admin" -e ADMIN_PASSWORD="admin123" autotrade
```
