# #TWSThreeTierAppChallenge

## Overview
This repository hosts the `#TWSThreeTierAppChallenge` for the TWS community. 
The challenge involves deploying a Three-Tier Web Application using ReactJS, NodeJS, and MongoDB, with deployment on AWS EKS. Participants are encouraged to deploy the application, add creative enhancements, and submit a Pull Request (PR). Merged PRs will earn exciting prizes!

**Get The Challenge here**

[![YouTube Video](https://img.youtube.com/vi/tvWQRTbMS1g/maxresdefault.jpg)](https://youtu.be/tvWQRTbMS1g?si=eki-boMemxr4PU7-)

## Prerequisites
- Basic knowledge of Docker, and AWS services.
- An AWS account with necessary permissions.

## Challenge Steps
- [Application Code](#application-code)
- [Jenkins Pipeline Code](#jenkins-pipeline-code)
- [Jenkins Server Terraform](#jenkins-server-terraform)
- [Kubernetes Manifests Files](#kubernetes-manifests-files)
- [Project Details](#project-details)

## Application Code
The `Application-Code` directory contains the source code for the Three-Tier Web Application. Dive into this directory to explore the frontend and backend implementations.

## Jenkins Pipeline Code
In the `Jenkins-Pipeline-Code` directory, you'll find Jenkins pipeline scripts. These scripts automate the CI/CD process, ensuring smooth integration and deployment of your application.

## Jenkins Server Terraform
Explore the `Jenkins-Server-TF` directory to find Terraform scripts for setting up the Jenkins Server on AWS. These scripts simplify the infrastructure provisioning process.

## Kubernetes Manifests Files
The `Kubernetes-Manifests-Files` directory holds Kubernetes manifests for deploying your application on AWS EKS. Understand and customize these files to suit your project needs.

## Project Details
🛠️ **Tools Explored:**
- Terraform & AWS CLI for AWS infrastructure
- Jenkins, Sonarqube, Terraform, Kubectl, and more for CI/CD setup
- Helm, Prometheus, and Grafana for Monitoring
- ArgoCD for GitOps practices

🚢 **High-Level Overview:**
- IAM User setup & Terraform magic on AWS
- Jenkins deployment with AWS integration
- EKS Cluster creation & Load Balancer configuration
- Private ECR repositories for secure image management
- Helm charts for efficient monitoring setup
- GitOps with ArgoCD - the cherry on top!

📈 **The journey covered everything from setting up tools to deploying a Three-Tier app, ensuring data persistence, and implementing CI/CD pipelines.**

# forked repo : abhiMahata (13/8/26)

Forked from LondheShubham153/TWSThreeTierAppChallenge

## What I Did
- Deployed the full 3-tier application on a live Kubernetes cluster
- Resolved ImagePullBackOff errors by patching deployments 
  to use publicly accessible Docker images
- Configured MongoDB with Persistent Volume and Persistent 
  Volume Claim for data durability
- Demonstrated Kubernetes self-healing — deleted frontend pod 
  and verified automatic recreation in under 15 seconds
- Scaled frontend deployment from 1 to 3 replicas across 
  multiple nodes

## Architecture
Internet → Frontend (nginx) → Backend (Node.js) → MongoDB

## Kubernetes Concepts Demonstrated
- Deployments and ReplicaSets
- ClusterIP Services for inter-pod communication
- Secrets for credential management
- Persistent Volumes for database storage
- Horizontal scaling with kubectl scale
- Self-healing via Deployment controllers
- Multi-node pod scheduling

## Screenshots
<img width="1920" height="1080" alt="Screenshot_2026-08-13_01-54-13" src="https://github.com/user-attachments/assets/282f4aab-35b5-41cd-b0f8-592a120538a6" />
<img width="1920" height="1080" alt="Screenshot_2026-08-13_01-54-55" src="https://github.com/user-attachments/assets/98cad6df-97e5-4a89-96c1-aea59a0a5c7f" />
<img width="1920" height="1080" alt="Screenshot_2026-08-13_01-56-07" src="https://github.com/user-attachments/assets/b506f427-4d05-433e-a5c4-4097333a8503" />
<img width="1920" height="1080" alt="Screenshot_2026-08-13_01-56-51" src="https://github.com/user-attachments/assets/2d6fb17d-ff98-40ab-9360-ebd7c781d7a8" />





## Tech Stack
Kubernetes | Docker | MongoDB | Node.js | React | kubectl
