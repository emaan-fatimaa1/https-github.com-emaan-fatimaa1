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

HelpDesk is a web-based ticket management system designed to help users create, track, and manage support tickets efficiently.

The project demonstrates the integration of a web application with DevOps practices using GitHub Actions, Docker, Docker Hub, and AWS EC2.

An automated CI/CD pipeline handles application building, validation, testing, container image publishing, deployment, and post-deployment health monitoring.

## 2. Application Preview

The application provides a centralized dashboard for creating, managing, and tracking support tickets, including their priorities and statuses.

### Application Interface

![HelpDesk Application](screenshots/screencapture-16-178-142-18-3000-2026-12-12-17_12_03.png)

## 3. Core Features

- Create and manage support tickets.
- View all submitted tickets.
- Update ticket statuses.
- Delete existing tickets.
- Track ticket priorities and statuses.
- Store ticket information in an SQLite database.
- Verify application availability and database connectivity through a health-check endpoint.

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
| Monitoring | Application Health Checks, Docker Logs, EC2 Resource Checks |
| Version Control | Git, GitHub |

## 5. System Architecture

HelpDesk follows a client-server architecture. The frontend communicates with the Express.js backend through REST API requests, while the backend manages application logic and database operations.

**Application Flow:**

`User → Frontend → REST API → Express.js Backend → SQLite Database`

**Main Components:**

- **Frontend:** Provides the interface for managing support tickets.
- **Backend:** Handles API requests, ticket operations, and application logic.
- **Database:** Stores ticket information and maintains persistent data.

## 6. CI/CD Pipeline

GitHub Actions automates the Continuous Integration and Continuous Deployment process.

The pipeline consists of the following stages:

1. **Build:** Sets up the Node.js environment and installs project dependencies.
2. **Validate:** Checks JavaScript files for syntax errors.
3. **Test:** Executes automated tests using Jest and Supertest.
4. **Docker:** Builds the application image and publishes it to Docker Hub.
5. **Deploy:** Deploys the application to the appropriate AWS EC2 environment using AWS Systems Manager.
6. **Monitor:** Performs application health checks after deployment.

### Workflow Execution

| Trigger | Pipeline Execution |
|---|---|
| Push to `development` | Build → Validate → Test → Docker → Deploy Development → Monitor |
| Push to `main` | Build → Validate → Test → Docker → Deploy Production → Monitor |
| Pull Request to `main` | Build → Validate → Test |

Pull requests run CI checks without publishing Docker images or triggering deployment. When a pull request is merged into `main`, the resulting push triggers the production pipeline.

### Reusable Composite Action

A reusable GitHub composite action is configured to standardize Node.js setup across workflow jobs and reduce repeated configuration.

### Successful CI/CD Workflow Execution

The GitHub Actions workflow automates application validation, testing, containerization, deployment, and post-deployment monitoring.

![GitHub Actions Workflow](screenshots/Screenshot%202026-12-12%20161049.png)

### Docker Image Publishing

The application Docker image is built and published to Docker Hub, making it available for deployment.

**Docker Hub Repository:** [emaanfatimaaa/helpdesk-app](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)

![Docker Hub Image](screenshots/Screenshot%202026-12-12%20101209.png)

## 7. Deployment & Environments

The application is deployed on AWS EC2 using Docker containers. Deployment operations are automated through GitHub Actions and AWS Systems Manager (SSM).

### Environment Configuration

| Environment | GitHub Branch | Application Port | Container |
|---|---|---:|---|
| Development | `development` | 3000 | `helpdesk-container` |
| Production | `main` | 3001 | `helpdesk-production` |

### Deployment Process

- GitHub Actions initiates deployment according to the target branch.
- Docker pulls the application image from Docker Hub.
- AWS Systems Manager executes deployment commands on the EC2 instance.
- Separate Docker containers run the Development and Production environments.
- Separate named Docker volumes maintain database data isolation between environments.

**Infrastructure Note:** Both environments currently run on the same EC2 instance for this project demonstration. They use separate containers, application ports, and named Docker volumes.

## 8. Automated Testing

Automated testing is implemented using Jest and Supertest to verify the application's API functionality.

The test suite covers:

- Ticket creation.
- Retrieving tickets.
- Updating ticket status.
- Deleting tickets.
- Validation of missing ticket details.

Tests can be executed locally and are also automatically run as part of the GitHub Actions CI pipeline.

**Run tests locally:**

```bash
npm test
```

## 9. Monitoring & Health Checks

Monitoring checks help verify application availability, container status, application logs, and EC2 resource utilization.

| Monitoring Component | Purpose |
|---|---|
| Application Health Check | Verifies application availability and database connectivity through the `/health` endpoint. |
| Docker Container Monitoring | Checks container status and restart count. |
| Application Logs | Uses Docker logs to inspect application activity and troubleshoot errors. |
| EC2 Resource Checks | Checks CPU usage, memory utilization, and disk space. |
| Automated Monitoring | GitHub Actions performs health checks after successful deployments. |

These checks help verify that the application is running correctly after deployment.

### Application Health Verification

The `/health` endpoint confirms that the application is running and the database connection is active.

![Application Health Check](screenshots/Screenshot%202026-12-12%20161830.png)

## 10. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Retrieve all tickets |
| POST | `/api/tickets` | Create a new ticket |
| PUT | `/api/tickets/:id` | Update ticket status |
| DELETE | `/api/tickets/:id` | Delete a ticket |
| GET | `/health` | Check application and database health |

## 11. Getting Started

Follow these steps to run the application locally.

### Prerequisites

Make sure the following tools are installed:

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

**4. Run automated tests**

```bash
npm test
```

**5. Start the application**

```bash
npm start
```

**6. Open the application**

Visit the following address in your browser:

```text
http://localhost:3000
```

## 12. Project Structure

The project is organized into separate directories for application code, database operations, automated testing, screenshots, and CI/CD configuration.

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

The following screenshot shows the organization of the project files and directories in Visual Studio Code.

![Project Structure](screenshots/Screenshot%202026-12-12%20101000.png)

---

## Project Information

**Project:** HelpDesk – Automated Ticket Management System

**Focus Areas:** DevOps | CI/CD | Docker | AWS EC2 | Deployment Automation | Monitoring

**Repository:** [GitHub](https://github.com/emaan-fatimaa1/https-github.com-emaan-fatimaa1)

**Docker Image:** [Docker Hub](https://hub.docker.com/r/emaanfatimaaa/helpdesk-app)
