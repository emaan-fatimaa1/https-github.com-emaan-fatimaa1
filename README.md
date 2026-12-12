# HelpDesk – Automated Ticket Management System

A web-based support ticket management application integrated with an automated DevOps pipeline for continuous integration, containerization, cloud deployment, and application monitoring.

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-5.3-000000?logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/Jest-Testing-C21325?logo=jest&logoColor=white" alt="Jest">
  <img src="https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/GitHub_Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/AWS-EC2-FF9900?logo=amazonaws&logoColor=white" alt="AWS">
</p>

<p align="center">
  <a href="https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1">GitHub Repository</a> |
  <a href="https://hub.docker.com/r/emaanfatimaaa/helpdesk-app">Docker Hub Image</a> |
  <a href="https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1/actions">GitHub Actions</a>
</p>

---

## 1. Project Overview

HelpDesk is a web-based ticket management system that allows users to create, track, update, and manage support tickets.

The project demonstrates practical DevOps implementation through GitHub Actions, Docker, Docker Hub, and AWS EC2.

An automated CI/CD pipeline handles application building, validation, testing, image publishing, deployment, and post-deployment health checks.

## 2. Application Preview

The application provides a centralized dashboard for managing support tickets, including their priorities and statuses.

![HelpDesk Application](screenshots/screencapture-16-178-142-18-3000-2026-12-12-17_12_03.png)

## 3. Core Features

- Create, view, update, and delete support tickets.
- Track ticket priorities and statuses.
- Store ticket information in an SQLite database.
- Check application availability and database connectivity through a health endpoint.

## 4. Technology Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Database | SQLite (sql.js) |
| Testing | Jest, Supertest |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Container Registry | Docker Hub |
| Cloud Infrastructure | AWS EC2 |
| Deployment Automation | AWS Systems Manager (SSM) |
| Monitoring | Health Checks, Docker Logs, EC2 Resource Checks |
| Version Control | Git, GitHub |

## 5. System Architecture

HelpDesk follows a client-server architecture. The frontend communicates with the Express.js backend through REST API requests, while the backend handles application logic and database operations.

**Application Flow:**

`User → Frontend → REST API → Express.js Backend → SQLite Database`

## 6. CI/CD Pipeline

GitHub Actions automates the Continuous Integration and Continuous Deployment process.

### Pipeline Stages

1. **Build:** Sets up Node.js and installs project dependencies.
2. **Validate:** Checks JavaScript files for syntax errors.
3. **Test:** Runs automated tests using Jest and Supertest.
4. **Docker:** Builds the application image and publishes it to Docker Hub.
5. **Deploy:** Deploys the application to AWS EC2 using Systems Manager.
6. **Monitor:** Performs health checks after deployment.

### Workflow Execution

| Trigger | Pipeline Execution |
|---|---|
| Push to `development` | Build → Validate → Test → Docker → Deploy Development → Monitor |
| Push to `main` | Build → Validate → Test → Docker → Deploy Production → Monitor |
| Pull Request to `main` | Build → Validate → Test |

Development and production deployments are managed through separate GitHub branches. Pull requests run CI checks without publishing images or deploying. Merging into `main` triggers the production pipeline.

### Reusable Composite Action

A reusable GitHub composite action (`setup-node-app`) standardizes Node.js setup across workflow jobs and reduces repeated configuration.

### Successful Workflow Execution

![GitHub Actions Workflow](screenshots/Screenshot%202026-12-12%20161049.png)

### Docker Image Publishing

The application image is built and published to Docker Hub.

**Docker Hub Repository:** [emaanfatimaaa/helpdesk-app](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)

![Docker Hub Image](screenshots/Screenshot%202026-12-12%20101209.png)

## 7. Cloud Deployment

The application is deployed on AWS EC2 using Docker containers. GitHub Actions automates deployment through AWS Systems Manager (SSM).

### Environment Configuration

| Environment | Branch | Port | Container |
|---|---|---:|---|
| Development | `development` | 3000 | `helpdesk-container` |
| Production | `main` | 3001 | `helpdesk-production` |

Both environments run on the same EC2 instance for this project demonstration, using separate containers, ports, and named Docker volumes.

### Database Persistence

Named Docker volumes maintain separate database storage for each environment:

- Development: `helpdesk-data`
- Production: `helpdesk-production-data`

Database data remains persistent across container recreation as long as the associated volumes are retained.

### GitHub Environments & Secrets

Separate GitHub Environments are configured for Development and Production deployments.

GitHub Secrets securely store deployment credentials:

| Secret | Purpose |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub authentication |
| `DOCKERHUB_TOKEN` | Docker Hub access token |
| `AWS_ACCESS_KEY_ID` | AWS authentication |
| `AWS_SECRET_ACCESS_KEY` | AWS authentication |

Credentials are accessed through GitHub Actions secrets instead of being hardcoded into workflow files.

## 8. Automated Testing

Jest and Supertest are used to verify API functionality.

The test suite covers:

- Ticket creation and retrieval.
- Ticket status updates.
- Ticket deletion.
- Validation of missing ticket details.

Tests run locally and automatically in the GitHub Actions CI pipeline.

```bash
npm test
```

## 9. Monitoring & Health Checks

The project includes application health checks, Docker container checks, log inspection, and EC2 resource checks.

| Component | Purpose |
|---|---|
| Application Health | Verifies application and database connectivity through `/health`. |
| Docker Monitoring | Checks container status and restart count. |
| Application Logs | Uses Docker logs for troubleshooting. |
| EC2 Resource Checks | Checks CPU, memory, and disk utilization. |
| Automated Health Checks | GitHub Actions verifies application health after deployment. |

### Application Health Verification

![Application Health Check](screenshots/Screenshot%202026-12-12%20161830.png)

## 10. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Retrieve all tickets |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/:id` | Update ticket status |
| DELETE | `/api/tickets/:id` | Delete a ticket |
| GET | `/health` | Check application and database health |

## 11. Getting Started

### Prerequisites

- Node.js 22
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1.git HelpDesk
```

**2. Navigate to the project directory**

```bash
cd HelpDesk
```

**3. Install dependencies**

```bash
npm install
```

**4. Run tests**

```bash
npm test
```

**5. Start the application**

```bash
npm start
```

Open the application at:

`http://localhost:3000`

## 12. Project Structure

```text
HelpDesk/
├── .github/
│   ├── actions/
│   │   └── setup-node-app/
│   │       └── action.yml
│   └── workflows/
│       └── ci.yml
├── database/
│   └── db.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── tests/
│   └── tickets.test.js
├── screenshots/
│   ├── screencapture-16-178-142-18-3000-2026-12-12-17_12_03.png
│   ├── Screenshot 2026-12-12 101000.png
│   ├── Screenshot 2026-12-12 161049.png
│   ├── Screenshot 2026-12-12 101209.png
│   └── Screenshot 2026-12-12 161830.png
├── backend.js
├── server.js
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
└── package-lock.json
```

### Project Structure Preview

![Project Structure](screenshots/Screenshot%202026-12-12%20101000.png)

---

**Project:** HelpDesk – Automated Ticket Management System

**Focus Areas:** DevOps | CI/CD | Docker | AWS EC2 | Deployment Automation | Testing | Monitoring

**GitHub Repository:** [View Project](https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1)

**Docker Hub:** [View Image](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)
