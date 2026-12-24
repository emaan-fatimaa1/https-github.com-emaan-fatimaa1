# HelpDesk – Automated Ticket Management System

<p align="center">
  A ticket management application enhanced with modern Cloud & DevOps practices, featuring containerization, automated CI/CD, AWS deployment, managed database integration, security scanning, and end-to-end monitoring.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-5.3-000000?logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Jest-Testing-C21325?logo=jest&logoColor=white" alt="Jest">
  <img src="https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/GitHub_Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Trivy-Security_Scan-1904DA?logo=aqua&logoColor=white" alt="Trivy">
  <img src="https://img.shields.io/badge/AWS-EC2-FF9900?logo=amazonaws&logoColor=white" alt="AWS">
  <img src="https://img.shields.io/badge/Prometheus-Monitoring-E6522C?logo=prometheus&logoColor=white" alt="Prometheus">
  <img src="https://img.shields.io/badge/Grafana-Dashboards-F46800?logo=grafana&logoColor=white" alt="Grafana">
  <img src="https://img.shields.io/badge/Uptime_Kuma-Uptime_Monitoring-5CDD8B?logo=uptimekuma&logoColor=white" alt="Uptime Kuma">
</p>

<p align="center">
  <a href="https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1">GitHub Repository</a> |
  <a href="https://hub.docker.com/r/emaanfatimaaa/helpdesk-app">Docker Hub Image</a> |
  <a href="https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1/actions">GitHub Actions</a>
</p>

---


## 1. Project Overview

HelpDesk is a web-based ticket management system that allows users to create, view, and manage support tickets. The application uses a Node.js and Express.js backend with a simple HTML, CSS, and JavaScript frontend.

Initially, the application used a local SQLite database. As part of its DevOps expansion, the database was migrated to Supabase PostgreSQL, the application was containerized using Docker, and an automated CI/CD pipeline was implemented using GitHub Actions.

The application is deployed on AWS EC2, with separate development and production deployment environments. Security scanning is integrated into the pipeline using Trivy, while Prometheus, Grafana, and Uptime Kuma provide monitoring and observability.

### Project Objectives

- Develop and maintain a functional HelpDesk application.
- Migrate from a local database to a managed PostgreSQL database.
- Containerize the application using Docker.
- Automate build, validation, testing, and deployment using GitHub Actions.
- Integrate container security scanning into the CI/CD pipeline.
- Deploy application environments on AWS EC2.
- Implement metrics collection, visualization, and availability monitoring.

---

## 2. Application Preview

The HelpDesk application provides a simple interface for managing support tickets.

![HelpDesk Application Preview](screenshots/screencapture-16-176-203-37-3000-2026-12-23-23_29_48.png)
---

## 3. Core Features

- Create and manage support tickets.
- View existing tickets through the application interface.
- REST API built with Express.js.
- PostgreSQL database integration through Supabase.
- Database connectivity and application health checks.
- Docker-based application containerization.
- Automated CI/CD pipeline using GitHub Actions.
- Automated application testing using Jest and Supertest.
- Container vulnerability scanning using Trivy.
- AWS EC2 deployment through AWS Systems Manager.
- Metrics collection and monitoring using Prometheus.
- Monitoring dashboards and metrics visualization using Grafana.
- Application uptime and availability monitoring using Uptime Kuma.

---

## 4. Technology Stack

| Category                | Technologies              |
| ----------------------- | ------------------------- |
| Frontend                | HTML, CSS, JavaScript     |
| Backend                 | Node.js, Express.js       |
| API                     | REST API                  |
| Database                | Supabase PostgreSQL       |
| Database Driver         | Node PostgreSQL (`pg`)    |
| Containerization        | Docker                    |
| Container Registry      | Docker Hub                |
| CI/CD                   | GitHub Actions            |
| Testing                 | Jest, Supertest           |
| Security Scanning       | Trivy                     |
| Cloud Platform          | AWS EC2                   |
| Deployment Automation   | AWS Systems Manager (SSM) |
| Metrics Collection      | Prometheus                |
| Visualization           | Grafana                   |
| Availability Monitoring | Uptime Kuma               |
| Version Control         | Git, GitHub               |

---

## 5. System Architecture

### Application Architecture

The application follows a frontend-backend architecture. The frontend communicates with the Express.js backend through REST API endpoints, while the backend manages data operations through Supabase PostgreSQL.

```mermaid
flowchart LR
    A[User] --> B[HelpDesk Frontend]
    B --> C[Express.js REST API]
    C --> D[Supabase PostgreSQL]
```

### DevOps Architecture

The DevOps workflow automates the application lifecycle, from source code management and CI/CD to cloud deployment and monitoring.

```mermaid
flowchart LR
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Build and Test]
    D --> E[Docker Build]
    E --> F[Trivy Scan]
    F --> G[Docker Hub]
    G --> H[AWS EC2]
    H --> I[HelpDesk Containers]
    I --> J[Supabase PostgreSQL]
    I -.-> K[Monitoring]
```
## 6. CI/CD Pipeline – GitHub Actions

GitHub Actions is used to automate the application build, validation, testing, containerization, security scanning, and deployment process.

The workflow is triggered by code pushes and pull requests to the configured branches.

### Pipeline Stages

| Stage        | Description                                                   |
| ------------ | ------------------------------------------------------------- |
| Build        | Installs dependencies and prepares the application.           |
| Validate     | Checks the application and workflow requirements.             |
| Test         | Runs automated tests using Jest and Supertest.                |
| Docker Build | Builds the application Docker image.                          |
| Trivy Scan   | Scans the container image for OS and library vulnerabilities. |
| Docker Push  | Publishes the image to Docker Hub.                            |
| Deployment   | Deploys the updated application to AWS EC2 through SSM.       |
| Health Check | Verifies application availability after deployment.           |

### Pipeline Execution

### CI/CD Pipeline Execution

![GitHub Actions Pipeline Execution](screenshots/Screenshot%202026-12-12%20161049.png)
The pipeline uses a reusable composite action for common Node.js setup tasks, reducing repeated configuration across workflow jobs.

**Workflow file:** `.github/workflows/ci.yml`

**Composite action:** `.github/actions/setup-node-app/action.yml`

---

## 7. Cloud Deployment – AWS EC2

The HelpDesk application is deployed on AWS EC2 using Docker containers.

AWS Systems Manager (SSM) is used to execute deployment commands on the EC2 instance, allowing GitHub Actions to automate deployment without requiring direct SSH access in the deployment workflow.

### Deployment Environments

The project uses separate development and production deployment environments.

| Environment | Container Name        | Application Port |
| ----------- | --------------------- | ---------------- |
| Development | `helpdesk-container`  | 3000             |
| Production  | `helpdesk-production` | 3001             |

Both environments use the managed Supabase PostgreSQL database.

### Deployment Process

1. GitHub Actions builds the Docker image.
2. Trivy scans the image for vulnerabilities.
3. The image is pushed to Docker Hub.
4. AWS Systems Manager executes deployment commands on EC2.
5. The updated container is started.
6. An application health check verifies the deployment.

**Docker Hub Image:** `emaanfatimaaa/helpdesk-app:latest`

[View Docker Hub Repository](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)

### Docker Hub Repository

![Docker Hub Repository](screenshots/Screenshot%202026-12-12%20101209.png)

---
## 8. Database Migration – SQLite to Supabase PostgreSQL

The original HelpDesk application used a local SQLite database. To improve database management and support cloud deployment, the application was migrated to Supabase PostgreSQL.

### Migration Changes

- Replaced the local SQLite database with Supabase PostgreSQL.
- Integrated the `pg` package for PostgreSQL connectivity.
- Added `dotenv` for environment variable management.
- Created a centralized database connection pool in `database/pool.js`.
- Added a database connection testing script.
- Updated application queries to work with PostgreSQL.

### Database Connection Architecture

```mermaid
flowchart LR
    A[HelpDesk Application] --> B[database/pool.js]
    B --> C[PostgreSQL Driver]
    C --> D[Supabase PostgreSQL]
```

Database credentials and connection details are stored in environment variables rather than being hardcoded in the application.

### Database Verification

The database connection was tested successfully, and ticket creation and retrieval were verified through the application API.

### Supabase PostgreSQL Database

![Supabase PostgreSQL Database](screenshots/Screenshot%202026-12-19%20141820.png)

### Database Records

The following screenshot shows records manually inserted into the Supabase PostgreSQL database.

![Manually Inserted Database Records](screenshots/Screenshot%202026-12-19%20141925.png)
```

## 9. Automated Testing

Automated API testing is implemented using Jest and Supertest.

The tests verify the application's API functionality and help identify issues before deployment.

### Testing Coverage

- API endpoint availability.
- Ticket creation.
- Ticket retrieval.
- Application health endpoint.
- Database connectivity.

### Test Execution

```bash
npm test
```

**Latest verified test result:** 5 tests passed.

---

## 10. Security Scanning – Trivy

Trivy is integrated into the GitHub Actions CI/CD pipeline to scan the Docker image for known security vulnerabilities.

### Security Scanning Configuration

- **Tool:** Trivy
- **GitHub Action:** `aquasecurity/trivy-action@v0.36.0`
- **Scan targets:** Operating system packages and application libraries.
- **Output format:** Table.

The scan checks the container image for known vulnerabilities in its operating system packages and application dependencies.

### Scan Results

The integrated scan reported operating system vulnerabilities and no Node.js package vulnerabilities in the displayed scan results.

\<!-- Add Trivy scan results screenshot here -->

---

## 11. Monitoring & Observability

Monitoring and observability are important parts of the HelpDesk DevOps implementation. They help track application health, collect system metrics, visualize performance information, and monitor service availability.

Three monitoring tools are used in this project, each serving a different purpose: Prometheus for metrics collection, Grafana for visualization, and Uptime Kuma for availability monitoring.

### Monitoring Architecture

```mermaid
flowchart LR
    A[HelpDesk Application<br/>AWS EC2] --> B[Prometheus]
    B --> C[Grafana]
    A --> D[Uptime Kuma]
    
    B --> E[Metrics Collection]
    E --> C
    D --> F[Uptime & Availability Status]
```

### 11.1 Prometheus – Metrics Collection

Prometheus is used as the metrics collection and monitoring system.

It collects time-series metrics from configured monitoring targets, helping observe system and application performance over time.

**Key Responsibilities:**

- Collects metrics from configured targets.
- Stores metrics as time-series data.
- Tracks resource and performance-related information.
- Provides metric queries for monitoring and analysis.

\<!-- Add Prometheus dashboard screenshot here -->

### 11.2 Grafana – Metrics Visualization & Dashboards

Grafana is used to visualize metrics collected by Prometheus through interactive monitoring dashboards.

It transforms collected metric data into graphs and visual panels, making it easier to understand system performance and identify unusual behavior.

**Key Responsibilities:**

- Connects to Prometheus as a data source.
- Displays metrics through dashboards and graphs.
- Helps analyze performance trends.
- Provides a centralized view of monitoring information.

\<!-- Add Grafana dashboard screenshot here -->

### 11.3 Uptime Kuma – Availability Monitoring

Uptime Kuma is used to monitor the availability and reachability of the HelpDesk application.

It performs configured availability checks and displays whether monitored endpoints are operational.

**Key Responsibilities:**

- Monitors application endpoint availability.
- Performs periodic health and uptime checks.
- Displays service status through a monitoring dashboard.
- Helps identify application downtime and availability issues.

\<!-- Add Uptime Kuma dashboard screenshot here -->

### Monitoring Tools – Summary

| Tool        | Main Purpose            | What It Monitors                           |
| ----------- | ----------------------- | ------------------------------------------ |
| Prometheus  | Metrics Collection      | Configured application and system metrics  |
| Grafana     | Visualization           | Metrics, graphs, and monitoring dashboards |
| Uptime Kuma | Availability Monitoring | Endpoint uptime and service reachability   |

Together, these tools provide a more complete monitoring setup by combining performance metrics, visual analysis, and application availability checks.

---

## 12. Application Health Checks

The application provides a `/health` endpoint to verify application and database connectivity.

**Endpoint:**

```http
GET /health
```

The health check verifies that the application is running and can communicate with the database.

\<!-- Add application health check screenshot here -->

---

## 13. API Endpoints

The HelpDesk backend exposes REST API endpoints for ticket management and application health monitoring.

| Method | Endpoint       | Description                             |
| ------ | -------------- | --------------------------------------- |
| GET    | `/health`      | Checks application and database health. |
| GET    | `/api/tickets` | Retrieves support tickets.              |
| POST   | `/api/tickets` | Creates a new support ticket.           |

---

## 14. Getting Started

Follow these steps to run the HelpDesk application locally.

### Prerequisites

- Node.js
- npm
- Git
- Docker (optional, for containerized execution)
- Supabase PostgreSQL database

### Clone the Repository

```bash
git clone https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1.git
```

```bash
cd https-github.com-emaan-fatimaa1
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root and configure the required PostgreSQL connection variables.

```env
DATABASE_URL=your_supabase_connection_string
PORT=3000
```

Keep the `.env` file private. Do not commit database credentials or secrets to GitHub.

### Test Database Connection

```bash
node database/test-connection.js
```

### Run the Application

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

### Run Automated Tests

```bash
npm test
```

### Run with Docker

Build the Docker image:

```bash
docker build -t helpdesk-app .
```

Run the container:

```bash
docker run -d \
  --name helpdesk-container \
  -p 3000:3000 \
  --env-file .env \
  helpdesk-app
```

---

## 15. Project Structure

```text
HelpDesk/
│
├── .github/
│   ├── actions/
│   │   └── setup-node-app/
│   │       └── action.yml
│   └── workflows/
│       └── ci.yml
│
├── database/
│   ├── pool.js
│   └── test-connection.js
│
├── public/
│   ├── app.js
│   ├── index.html
│   └── style.css
│
├── screenshots/
│
├── tests/
│   └── tickets.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── README.md
├── backend.js
├── package-lock.json
├── package.json
└── server.js
```

---



## Project Focus Areas

This project demonstrates practical implementation of:

- Application development and Docker containerization.
- Managed database integration with Supabase PostgreSQL.
- CI/CD automation using GitHub Actions.
- Automated testing and container security scanning.
- AWS EC2 cloud deployment using Systems Manager.
- Metrics collection using Prometheus.
- Monitoring dashboards and visualization using Grafana.
- Application availability monitoring using Uptime Kuma.

---

## Project Links

- **GitHub Repository:** [HelpDesk](https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1)
- **Docker Hub:** [helpdesk-app](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)

---

<p align="center">
  <strong>Developed by Emaan Fatima</strong><br>
  Aspiring Cloud &amp; DevOps Engineer
</p>
