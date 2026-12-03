
pipeline {
    agent any

    environment {
        IMAGE_NAME = "campusconnect"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t campusconnect:latest .'
            }
        }
    }

    post {
        success {
            echo 'CampusConnect CI/CD Pipeline Successful!'
        }
        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
