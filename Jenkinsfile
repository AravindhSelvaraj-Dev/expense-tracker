pipeline {
    agent any

    stages {
        stage('Build backend image') {
            steps {
                sh 'docker build -t expense-backend:${BUILD_NUMBER} ./backend/Spring-boot'
            }
        }

        stage('Build frontend image') {
            steps {
                sh 'docker build -t expense-frontend:${BUILD_NUMBER} ./frontend/javascript'
            }
        }
    }
}
