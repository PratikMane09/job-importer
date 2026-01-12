

## Tech Stack
- **Frontend**: Next.js 14, TailwindCSS
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Queue**: Bull (Redis based)
- **Services**: Docker (optional for deployment)

## System Design

### 1. Data Ingestion Stream
- **Scheduled Jobs**: A cron job (`src/jobs/scheduledImport.js`) runs every hour.
- **Manual Trigger**: Users can trigger imports via the Frontend UI.
- **Fetching**: The `apiService` fetches XML feeds from configured sources (Jobicy, HigherEdJobs) and normalizes them into a standard JSON format.

### 2. Queue Processing (Scalability)
- **Producer**: When an import is triggered, jobs are batched (size: 50) and added to a Redis-based queue (`import-jobs`).
- **Consumer**: Worker processes (`src/workers/jobProcessor.js`) pick up jobs.
- **Concurrency**: Configurable concurrency (default: 5) allowing parallel processing of job batches.
- **Reliability**: Failed jobs are logged with reasons. The ImportLog tracks the overall status of the bulk operation.

### 3. Data Storage (Schema Design)
- **Jobs Collection**: Stores unique jobs. Uses `jobId` (deduced from GUID or Link) as a unique index to prevent duplicates. Uses `upsert` operations to handle updates efficiently.
- **ImportLogs Collection**: Tracks the history of each import run (Source, Status, Counts, Timestamps).

## Directory Structure

/client             # Next.js Frontend
  /app              # App Router pages
  /components       # UI Components
  /lib              # API clients

/server             # Express Backend
  /src
    /config         # DB, Redis config
    /controllers    # Rquest handlers
    /job            # Cron jobs
    /models         # Mongoose models
    /routes         # API routes
    /services       # Business logic
    /utils          # Helpers 
    /workers        # Background processors
`

