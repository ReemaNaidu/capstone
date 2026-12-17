# HerSupport — Women Support & Awareness Portal

A MERN-stack learning project with public resource browsing and an admin-only resource management area.

## Features
- Public home page, resource directory, title search, category filter and resource detail page.
- Admin login using bcrypt-hashed passwords and JWT authentication.
- Admin dashboard to create, edit and delete resources.
- Mongoose validation for required fields, category, description length and website URL.
- Eight sample resources (two in each category).
- Responsive React UI; API calls use Fetch with async/await.

## Requirements
- Node.js 18+ and npm
- MongoDB local installation or a MongoDB Atlas database

## 1. Configure the backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI`, `JWT_SECRET`, and the admin credentials. Use a long, random JWT secret. Do not commit `.env`.

Create the initial admin and sample data:
```bash
npm run seed
```
The seed script creates the admin only if that email does not already exist. It inserts the eight sample resources only when the resources collection is empty.

Start the API:
```bash
npm run dev
```
API base URL: `http://localhost:5000/api`; health check: `http://localhost:5000/api/health`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `.env.example` to `.env`. Set `VITE_API_URL=http://localhost:5000/api`.

Start React:
```bash
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Admin login
Use the email and password configured in `server/.env` before running `npm run seed`. Change the example password before using the application. There is no public registration route.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/resources` | Public | List resources; optional `?search=...&category=...` |
| GET | `/api/resources/:id` | Public | Get one resource |
| POST | `/api/resources` | Admin JWT | Add resource |
| PUT | `/api/resources/:id` | Admin JWT | Update resource |
| DELETE | `/api/resources/:id` | Admin JWT | Delete resource |

For protected requests, send `Authorization: Bearer <token>`.

### Example resource body
```json
{
  "title": "Example support resource",
  "category": "Helplines",
  "description": "A sample description with at least twenty characters.",
  "contactNumber": "181",
  "websiteLink": "https://example.org"
}
```
Allowed categories: `Women's Rights`, `Government Schemes`, `Helplines`, `Support Organizations`.

## Postman testing
1. POST `/api/auth/login` with `{ "email": "...", "password": "..." }`; copy the returned token.
2. GET `/api/resources` and GET `/api/resources/:id` without a token.
3. POST, PUT and DELETE resource endpoints with the token in the Bearer Token authorization field.
4. Confirm protected requests without a token return 401 and invalid input returns a validation error.

## Deployment outline
- Create a MongoDB Atlas database and use its connection string as the backend `MONGO_URI`.
- Deploy the `server` folder to a Node-compatible host. Configure `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `PORT` in its environment settings.
- Deploy the `client` folder to a static host. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
- Update the backend `CLIENT_URL` to the deployed frontend origin.
- Run the seed script once against the production database to create the admin and initial resources. Do not expose admin credentials in frontend code.

## AI-assisted development record (customize after your own testing)
Include at least three AI tasks in your project submission. Example entries:
1. **Code generation prompt:** "Create an Express REST API with Mongoose CRUD routes for a resource directory and JWT-protected admin writes." Checked by reviewing routes, running the server and testing each endpoint in Postman.
2. **Debugging prompt:** "Review this React Fetch request and explain why the API returns a CORS error." Checked by inspecting browser devtools, confirming the configured frontend origin and retrying the request.
3. **Documentation prompt:** "Draft a README with local setup, environment variables and API endpoint documentation." Checked by running the documented commands from a clean install and comparing every endpoint with the implementation.

Record the actual prompts you used and what you personally verified. Do not claim tests you have not run.

## Important production improvements
This is a starter/college project, not a verified emergency-service directory. Confirm every helpline, scheme, organization, eligibility rule and URL against official sources before publishing. Add rate limiting, security headers, stricter URL validation, request-size limits, centralized validation, token expiry handling and secure deployment configuration before real-world use. Consider httpOnly secure cookies instead of localStorage for production authentication.
