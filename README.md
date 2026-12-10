# Smart PDF Assistant

Smart PDF Assistant is a full-stack MERN application that lets users upload PDFs and ask grounded questions across their selected documents. It extracts PDF text, creates vector embeddings, searches relevant passages in Pinecone, and generates page-cited answers with OpenAI or Gemini.

## Highlights

- JWT authentication with secure HttpOnly cookies
- Per-user PDF storage in MongoDB GridFS and authorization checks
- Multer PDF uploads with a 20 MB limit
- Text extraction and page-aware chunking
- OpenAI or Gemini embeddings and chat responses
- Pinecone semantic search with user/document metadata filters
- Source citations with PDF, page, and paragraph links
- Conversation history with recent chat context
- Processing states and per-PDF error reporting

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Multer
- **Database:** MongoDB with Mongoose
- **AI/RAG:** OpenAI or Gemini, LangChain utilities, Pinecone
- **PDF:** pdf-parse, React PDF Viewer
- **Tooling:** Node test runner, GitHub Actions

## Architecture

```mermaid
flowchart LR
  U[User] --> C[React Client]
  C -->|HttpOnly JWT cookie| A[Express API]
  A -->|Auth, metadata, PDF bytes| M[(MongoDB + GridFS)]
  A -->|Extract and chunk| P[pdf-parse]
  P --> E[Embedding Provider]
  E --> V[(Pinecone)]
  C -->|Selected PDFs and question| A
  A -->|Vector search| V
  V --> R[RAG Answer Generator]
  R -->|Grounded answer and sources| C
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Login and set an HttpOnly cookie |
| `GET` | `/api/auth/me` | Get the current user |
| `POST` | `/api/auth/logout` | Clear the authentication cookie |
| `GET` | `/api/pdfs` | List the user's PDFs |
| `POST` | `/api/pdfs` | Upload a PDF |
| `GET` | `/api/pdfs/:id/file` | Stream an owned PDF |
| `DELETE` | `/api/pdfs/:id` | Delete a PDF and its vectors |
| `POST` | `/api/chats/ask` | Ask a RAG question |
| `GET` | `/api/health` | Health check |

## Local Setup

### Prerequisites

- Node.js 20+
- MongoDB
- A Pinecone account and index
- An OpenAI or Gemini API key

### 1. Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### 2. Configure the server

Copy `server/.env.example` to `server/.env` and fill in the values:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/smart-pdf
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d

AI_PROVIDER=openai
OPENAI_API_KEY=your-key
PINECONE_API_KEY=your-key
PINECONE_INDEX=smart-pdf
```

For Gemini, set `AI_PROVIDER=gemini`, `GEMINI_API_KEY`, and the matching embed/chat model names.

### 3. Configure the client

Copy `client/.env.example` to `client/.env` if you need a custom API URL.

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Create the Pinecone index

- OpenAI embeddings: 1536 dimensions, cosine metric
- Gemini embeddings: use the dimension required by the selected Gemini embedding model

### 5. Run the project

```bash
npm run dev
```

Open `http://localhost:5173`.

## Verification

```bash
npm test
npm run build
npm run verify
```

GitHub Actions also runs the server tests and client build on pushes and pull requests.

## Production Deployment

The root `render.yaml` deploys the Express API and React client as separate Render services.

Before deployment:

- Set `NODE_ENV=production`.
- Use a secure, persistent MongoDB connection.
- Replace placeholder API secrets.
- Enable HTTPS so authentication cookies are marked secure.
- Monitor MongoDB GridFS storage usage and configure backups; PDF content is stored in the MongoDB database.
- Pin and monitor AI/provider usage and rate limits.

### Deploy to Render

Create a Render Blueprint from this repository. It creates the `smart-pdf-assistant-api` web service and `smart-pdf-assistant-web` static site, with a client-side route fallback for React Router. The API is pinned to Node.js 20 to match CI. PDF contents are stored in MongoDB GridFS, so they persist across Render restarts. Provide these values privately in the API service's Render environment:

If configuring a Render Web Service manually, set **Root Directory** to `server`, **Build Command** to `npm ci`, and **Start Command** to `npm start`. Do not use the repository-root `npm run build` command for the API service; it builds the React client and expects the client dependencies to be installed.

- `CLIENT_URL`: `https://smart-pdf-assistant-web.onrender.com`
- `MONGO_URI`: MongoDB connection string
- `OPENAI_API_KEY` or `GEMINI_API_KEY`, matching `AI_PROVIDER`
- `PINECONE_API_KEY` and `PINECONE_INDEX`

The static site builds with `VITE_API_URL=https://smart-pdf-assistant-api.onrender.com/api`. After deployment, verify `https://smart-pdf-assistant-api.onrender.com/api/health` returns `{"ok":true}`, then open `https://smart-pdf-assistant-web.onrender.com`.

Render's free API service may sleep while idle and cold-start on the next request. The API uses `SameSite=None; Secure` cookies for the separately hosted frontend. Keep `CLIENT_URL` restricted to the deployed frontend origin.

## Project Structure

```text
server/src
  config/       Environment and database configuration
  controllers/  Authentication, PDF, and chat handlers
  middleware/   JWT auth, uploads, and error handling
  models/       User, PDF, and chat schemas
  services/     PDF storage, extraction, chunking, embeddings, vectors, and RAG
  routes/       Express route definitions

client/src
  api/          Axios and API modules
  context/      Authentication, PDF, and chat state
  components/   Reusable application components
  pages/        Login, register, and dashboard views
```

## Known Limitations

- Image-only/scanned PDFs require OCR; `pdf-parse` cannot extract text from them.
- MongoDB GridFS stores file contents in the configured MongoDB database; monitor its storage quota and backups.
- The AI response quality depends on chunk extraction, model, and Pinecone retrieval.
- The upload flow processes files synchronously; large files are not handled with a background job queue.
