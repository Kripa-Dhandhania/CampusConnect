
pipeline {

    agent any

    environment {
        IMAGE_NAME = "campusconnect"
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading CampusConnect source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                bat 'npm ci'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running CampusConnect tests...'
                bat 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building CampusConnect Docker image...'
                bat 'docker build -t campusconnect:latest .'
            }
        }

    }

    post {

        success {
            echo 'SUCCESS: CampusConnect pipeline completed!'
        }

        failure {
            echo 'FAILED: Please check the Jenkins console output.'
        }

    }
}
