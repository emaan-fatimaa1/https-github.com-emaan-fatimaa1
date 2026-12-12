# HelpDesk – Automated Ticket Management System

A web-based ticket management application with an automated DevOps pipeline for continuous integration, containerization, cloud deployment, and application monitoring.

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-green?logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-5.3-black?logo=express" alt="Express.js">
  <img src="https://img.shields.io/badge/Database-SQLite-blue?logo=sqlite" alt="SQLite">
  <img src="https://img.shields.io/badge/Docker-Containerized-blue?logo=docker" alt="Docker">
  <img src="https://img.shields.io/badge/GitHub_Actions-CI%2FCD-2088FF?logo=githubactions" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/AWS-EC2-orange?logo=amazonaws" alt="AWS EC2">
</p>

## 📌 Project Overview

HelpDesk is a web-based ticket management system designed to help users create, track, and manage support tickets efficiently.

Beyond application development, this project demonstrates an automated DevOps workflow using GitHub Actions and Docker, with separate Development and Production deployments on AWS EC2.

The pipeline automates building, validation, testing, Docker image publishing, deployment, and application health monitoring.


## 🖥️ Application Preview

The HelpDesk application provides a centralized interface for creating, managing, and tracking support tickets, with an overview of ticket statuses and priorities.

### Application Interface

![HelpDesk Dashboard](screenshots/screencapture-16-178-142-18-3000-2026-12-12-17_12_03.png)


## 🛠️ Technology Stack

The project uses the following technologies across application development and DevOps implementation.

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
| Monitoring | Application Health Checks, Docker Logs, EC2 Resource Monitoring |
| Version Control | Git, GitHub |


## 🏗️ System Architecture

HelpDesk follows a simple client-server architecture. The frontend communicates with the Express.js backend through REST APIs, while the backend handles ticket operations and database interactions.

**Application Flow:**

`User → Frontend → Express.js Backend → SQLite Database`

- **Frontend:** Provides the user interface for managing support tickets.
- **Backend:** Handles API requests and application logic.
- **Database:** Stores ticket information and maintains persistent data.


## ⚙️ CI/CD Pipeline

The project uses GitHub Actions to automate the Continuous Integration and Continuous Deployment (CI/CD) process.

The pipeline performs the following stages:

1. **Build:** Sets up the Node.js environment and installs project dependencies.
2. **Validate:** Checks JavaScript files for syntax errors.
3. **Test:** Executes automated tests using Jest and Supertest.
4. **Docker:** Builds the application image and pushes it to Docker Hub.
5. **Deploy:** Automatically deploys the application to the appropriate AWS EC2 environment.
6. **Monitor:** Performs application health checks after deployment.

### Pipeline Triggers

- **Development branch:** Triggers the development deployment workflow.
- **Main branch:** Triggers the production deployment workflow.
- **Pull Requests to Main:** Run build, validation, and testing before merging.

### CI/CD Workflow

`GitHub → Build → Validate → Test → Docker → Deploy → Monitor`

## ☁️ Deployment & Environments

The application is deployed on AWS EC2 using Docker containers and automated deployment through GitHub Actions and AWS Systems Manager (SSM).

Two separate deployment environments are configured:

| Environment | GitHub Branch | Application Port | Container |
|---|---|---:|---|
| Development | `development` | 3000 | `helpdesk-container` |
| Production | `main` | 3001 | `helpdesk-production` |

### Deployment Process

- GitHub Actions triggers deployment based on the target branch.
- Docker pulls the latest application image from Docker Hub.
- AWS Systems Manager executes deployment commands on EC2.
- Separate Docker containers and database volumes maintain environment separation.

**Infrastructure Note:** Both environments currently run on the same EC2 instance for this project demonstration.


## 📊 Monitoring & Health Checks

Monitoring is implemented to verify application availability, container health, and EC2 resource utilization.

The project includes:

- **Application Health Checks:** A `/health` endpoint verifies application availability and database connectivity.
- **Docker Container Monitoring:** Checks container status and restart count.
- **Application Logs:** Uses Docker logs to inspect application activity and troubleshoot errors.
- **EC2 Resource Monitoring:** Monitors CPU usage, memory utilization, and disk space.
- **Automated Monitoring:** GitHub Actions performs health checks after successful deployments.

These checks help verify that the application is running correctly after deployment.


## 🚀 Getting Started

Follow these steps to run the HelpDesk application locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone <YOUR-REPOSITORY-URL>
```

**2. Navigate to the project directory**

```bash
cd HelpDesk
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the application**

```bash
npm start
```

**5. Open in your browser**

```text
http://localhost:3000
```

