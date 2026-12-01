.PHONY: help dev build preview docker-build docker-run docker-stop docker-dev clean lint

# Variables
APP_NAME = portfolio-senior
DOCKER_IMAGE = $(APP_NAME):latest
PORT = 8080

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev: ## Start development server
	npm run dev

build: ## Build for production
	npm run build

preview: ## Preview production build
	npm run preview

lint: ## Run linter
	npm run lint

docker-build: ## Build Docker image
	docker build -t $(DOCKER_IMAGE) .

docker-run: docker-build ## Build and run Docker container
	docker run -d --name $(APP_NAME) -p $(PORT):80 $(DOCKER_IMAGE)
	@echo "Portfolio running at http://localhost:$(PORT)"

docker-stop: ## Stop Docker container
	docker stop $(APP_NAME) || true
	docker rm $(APP_NAME) || true

docker-dev: ## Start with docker-compose (dev mode)
	docker compose --profile dev up portfolio-dev

docker-prod: ## Start with docker-compose (production)
	docker compose up -d portfolio

clean: ## Remove build artifacts and containers
	rm -rf dist node_modules
	docker stop $(APP_NAME) 2>/dev/null || true
	docker rm $(APP_NAME) 2>/dev/null || true
	docker rmi $(DOCKER_IMAGE) 2>/dev/null || true
