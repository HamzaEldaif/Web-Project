# AI Use Declaration

**Tool used:** Claude (Anthropic)

No passwords, database connection strings or secret keys were shared with the AI tool.

## AI-assisted code and content

| Purpose | Files / features affected |
|---|---|
| Generated the first version of the Express API: Mongoose schemas, register/login/logout, session cookies, password hashing, CRUD routes, owner-only update/delete, error handling, seed script | `server/` (all files) |
| Generated the client integration with the API: API helper, auth context, protected routes, header changes, exercise form, edit/delete actions, loading/error/empty/success messages | `client/src/api.js`, `client/src/context/`, `client/src/App.jsx`, `client/src/main.jsx`, `client/src/components/` (Header, ExerciseCard, ExerciseForm, ProtectedRoute), `client/src/pages/` (Home, Login, Register, ExerciseNew, ExerciseEdit, About), CSS additions in `Header.css`, `Home.css` and `styles/theme.css`, `client/vite.config.js` |
| Suggested upgrading `mongoose` and `connect-mongo` after `npm audit` reported vulnerabilities | `server/package.json`, `server/package-lock.json` |
| Explanations and troubleshooting for Git, MongoDB Atlas and Render deployment (environment variables, rewrite rules, cookie settings) | Deployment configuration, no extra code files |
| Drafted documentation | `README.md`, `AI-USE.md`, `.env.example` files |

## What the team did

- Created the MongoDB Atlas cluster and database user, and kept the connection string only in environment variables.
- Deployed the API (Render Web Service) and the client (Render Static Site), and set the environment variables and rewrite rules.
- Tested the deployed application in a private window and on a phone: registration, login, logout, session persistence, creating, editing and deleting exercises, and the session cookie flags.
- Ran `npm audit`, applied the dependency upgrade, and checked that the API still worked.
- Committed and pushed the code to the shared GitHub repository.


