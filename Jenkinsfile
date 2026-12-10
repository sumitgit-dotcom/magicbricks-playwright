pipeline {
  agent any

  tools { nodejs 'nodejs' }   // name from Manage Jenkins > Tools

  options {
    timestamps()
    timeout(time: 30, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }

  parameters {
    string(name: 'BASE_URL', defaultValue: 'https://www.magicbricks.com', description: 'Site under test')
    choice(name: 'SUITE', choices: ['smoke:deploy', 'regression', 'api', 'api:pages', 'suite:ui', 'test'], description: 'npm script to run')
  }

  environment {
    CI = 'true'
    BASE_URL = "${params.BASE_URL}"
    PLAYWRIGHT_BROWSERS_PATH = "${WORKSPACE}/.pw-browsers"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install') {
      steps {
        script {
          def run = { cmd -> isUnix() ? sh(cmd) : bat(cmd) }
          run 'npm ci'
          run 'npx playwright install --with-deps chromium'
        }
      }
    }

    stage('Test') {
      steps {
        script {
          def cmd = "npm run ${params.SUITE}"
          isUnix() ? sh(cmd) : bat(cmd)
        }
      }
    }
  }

  post {
    always {
      publishHTML(target: [
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright Report',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: true
      ])
      junit testResults: 'playwright-report/junit.xml', allowEmptyResults: true
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
    }
  }
}
