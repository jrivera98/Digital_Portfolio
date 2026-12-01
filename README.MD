# Operational Intelligence AI Assistant

AI powered decision support system for alert trend analysis, forecasting, resource allocation, and staffing schedule recommendations.

---

## Overview

Operations teams often react to alerts only after incidents occur. Historical alert data, logs, and staffing patterns are frequently disconnected across multiple systems, making it difficult to forecast workload, optimize staffing, and proactively manage operational risk.

The **Operational Intelligence AI Assistant** was built to solve this problem by combining:
- RAG Architecture
- Historical alert analytics
- Forecasting logic
- Staffing optimization
- NLP layer for question answering

This system allows managers and operational teams to ask business questions in simple text and receive data driven recommendations

---

## Key Features

- Natural language operational question answering
- Alert trend analysis by shift, priority, and timeframe
- Forecasting likely increases in alert demand
- Resource allocation recommendations
- Automated staffing schedule generation
- Alert spike detection
- Breach frequency analysis
- Historical log retrieval using vector search
- Oncall rotation schedule recommendations
- Executive operational health insights

---

## Example Questions Users Can Ask

### Forecasting

- Will vibration alerts increase next week for Offshore Shift?
- Are RPM alerts likely to rise this weekend?
- Should we expect higher overnight alert volume tomorrow?

### Resource Allocation

- How many people do I need this Tuesday for Onshore Shift?
- Do I need additional Offshore coverage tonight?
- Are current staffing levels enough for expected workload?

### Scheduling

- Create a staffing plan for next week
- Build next week's on-call schedule
- Create a weekend coverage schedule based on recent trends

---

## Business Value

This system helps organizations move from **reactive support operations** to **proactive operational planning**.

### Benefits:

- Reduce understaffing during alert surges
- Prevent overstaffing during low-demand periods
- Improve response times
- Detect recurring operational risks
- Identify noisy or poorly tuned alerts
- Optimize shift planning
- Provide leadership visibility into system health

---

## System Architecture

User Question
   ↓
Intent Classification Layer
   ↓
Parameter Extraction Layer
   ↓
Analytics Engine + Vector Retrieval Layer
   ↓
LLM QA Assistant
   ↓
Forecast / Recommendation / Schedule Output

## How to Run

# 1. Clone Repository

git clone <your-repo-url>
cd operational-intelligence-ai-assistant

# 2. Setup venv & dependencies 
python -m venv .venv
.venv\Scripts\activate.bat

pip install -r requirements.txt

# 3. Pull Required Models

Embedding model:
    ollama pull qwen3-embedding:0.6b

Intent classification and Parameter Extraction model:
    ollama pull qwen3:1.7b

Question and Answering Model:
    ollama pull qwen2.5:1.5b

# 4. Start Ollama server
*ollama by default runs on port:11434 so to run muiltiple models you must create an env varible name **OLLAMA_HOST** ans set it for every instance* 

- run instance on specific port 
set OLLAMA_HOST=127.0.0.1:{port_number}
ollama serve

ex) set OLLAMA_HOST=127.0.0.1:11436
    ollama serve

- to kill ollama instance
taskkill /IM ollama.exe /F

# 5. Make sure you have the following Dataset Files
*path: ver1/src/data*

- alerts.csv
- log_summaries.csv
- staffing_resource_history.csv

# 6. Run App

python main.py

    Question Examples:
    - Will vibration alerts increase next week for Offshore Shift?
    - How many people do I need this Tuesday?
    - Create a staffing plan for next week

## Version History
v1.0 — Core Prototype
Date: April 2026

    - Intent classification layer
    - Parameter extraction layer
    - Alert analytics engine
    - RAG retrieval pipeline
    - Staffing recommendations
    - CSV-based datasets

## Future Improvements
- UI
- better forecasting models
- Root cause clustering
- Automate incident prioritization
- Cross-industry support:
    healthcare
    retail
    engineering
    legal operations