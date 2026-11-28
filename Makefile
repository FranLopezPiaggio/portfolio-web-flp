.PHONY: dev build start lint typecheck gates clean impl review

dev:
	npm run dev

build:
	npm run build

start:
	npm run start

lint:
	npm run lint

typecheck:
	npm run typecheck

gates: lint typecheck build

clean:
	rm -rf .next node_modules
	npm install

impl:
	harness . impl $(TASK)

review:
	harness . review $(TASK)
