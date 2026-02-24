
# Hacker News UI Automation – Advanced Playwright Suite

## Overview
This project demonstrates a production-ready Web UI automation framework built using Playwright.
It validates ranking logic, navigation, pagination, and homepage integrity on Hacker News.

## Key Features
- Page Object Model (POM)
- Advanced ranking validation (descending score logic)
- Edge-case handling for missing scores/comments
- Screenshots & video capture on failure
- HTML reporting
- Parallel test execution
- Clean scalable folder structure

## Setup Instructions
1. Install dependencies:
   npm install

2. Install Playwright browsers:
   npx playwright install

## Execute Tests
npx playwright test

## View HTML Report
npx playwright show-report

## Design Decisions
- Utility layer for ranking validation to separate business logic
- Defensive coding for optional UI elements
- Fail-fast meaningful assertions
- Configured retry + trace for debugging stability

## Why This Framework?
- Maintainable
- Scalable
- CI-ready
- Interview-ready demonstration of automation architecture maturity

---
Author: QA Automation Engineer Candidate
"# hackernews-Playwright" 
