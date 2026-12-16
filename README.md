# Team 10 – Dependency Aware Parallel Build System (JS / Turborepo version)

Our own build engine for JavaScript monorepos (npm workspaces + `turbo.json`), compared with Turborepo on the same projects, with a web app (login, projects, live task graph, "Run Turborepo").

| Engine | What it does | Code |
|---|---|---|
| E1 Dependency Graph | reads `package.json` workspaces + `turbo.json`, builds the DAG, rejects cycles, critical-path weights | `js_engine.py` `_Graph` |
| E2 Parallel Scheduling and Execution | Kahn's algorithm + max-heap by weight, 8-thread pool, each task = `npm run build` child process | `js_engine.py` `_build` loop, `npm_runner` |
| E3 Incremental Cache | time + size check, SHA-256 fingerprints, SQLite cache: skip / restore / run | `js_engine.py` `token`, `fingerprint`, `save`, `cached`, `restore` |
| E4 Monitoring and Performance | events + timings, WebSocket to the browser, build history | `js_engine.py` `emit`, `js_web/` |

## Folders (`TURBO_REPO_WORKING/`)
- `js_engine/` – the engine and its tests
- `js_web/` – FastAPI backend (`backend/app.py`) + React page (`web/`) and tests
- `phase3_turbo_study/` – small 4-package test monorepo
- `phase4_test_projects/` – generator for the larger test monorepos (`corpus/` is created by `build_corpus.py`)
- `phase6_benchmark/` – benchmark script and results vs Turborepo
- `TURBOREPO_BUILDING.md` – design, tests and results, phase by phase; `JS_ECOSYSTEM_RESEARCH.md` – background research

## Requirements
Windows, Python 3.13, Node.js 22 (npm 10).

## How to run (cmd)
```cmd
pip install -r requirements.txt

cd TURBO_REPO_WORKING\phase3_turbo_study
npm install
cd ..\phase4_test_projects
python build_corpus.py
cd ..\js_web\web
npm install
npm run build
cd ..
python -m uvicorn backend.app:default_app --factory --port 8000
```
Open http://127.0.0.1:8000, register, add a project, click **Build (ours)** / **Run Turborepo**.

## Tests
```cmd
cd TURBO_REPO_WORKING\js_engine && python -m pytest tests -q
cd ..\js_web && python -m pytest tests -q
cd web && npx vitest run
```
