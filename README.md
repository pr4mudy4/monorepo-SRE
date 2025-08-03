# 🛠️ SRE Take-Home Assignment – Go & Node.js Microservices on Kubernetes

This repository contains two simple backend services written in **Go** and **Node.js**, containerized, and deployed with Kubernetes. CI/CD automation is handled using **GitHub Actions**.

## 📁 Project Structure

.
|-- go-service/ # Go-based backend app 
|-- node-service/ # Node.js-based backend app 
|-- k8s/ # Kubernetes manifests 
|-- .github/workflows/ # CI/CD pipeline 
|-- README.md # This file

## 🚀 Services Overview

### Go Service (`go-service`)

-   Language: Go
    
-   Endpoint: `GET /healthz`
    
-   Port: 8080
    

### Node.js Service (`node-service`)

-   Language: Node.js (Express)
    
-   Endpoint: `GET /healthz`
    
-   Port: 3000

## ⚙️ CI/CD Pipeline (GitHub Actions)

The pipeline performs the following steps:

1.  **On push to `main` branch:**
    
    -   Builds Docker images for both services
        
    -   Pushes images to Docker Hub
        
    -   (Optional) Validates Kubernetes manifests
        
2.  **Secrets Required:**
    
    -   `DOCKERHUB_USERNAME`
        
    -   `DOCKERHUB_TOKEN`
        

See `.github/workflows/ci-cd.yaml` for full details.

## 📦 Docker Images

Images are tagged and pushed as:
``docker.io/<your-username>/go-service:latest``
``docker.io/<your-username>/node-service:latest``
Replace `<your-username>` with your Docker Hub ID.

## ☸️ Kubernetes Deployment

All manifests are located in the `k8s/` folder.
``kubectl apply -f k8s/``
Ingress:
If using Minikube:
``minikube addons enable ingress``
``minikube ip ``

🧪 How to Run Locally

Go Service
``cd go-service``
``go run main.go``
``curl http://localhost:8080/healthz``

Node Service
``cd node-service``
``npm install``
``npm start``
``curl http://localhost:3000/healthz``

📬 Contact
``pramudya.aviani@gmail.com (setha)``
