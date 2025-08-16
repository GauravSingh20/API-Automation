# API Automation Project

This project is a TypeScript-based API automation framework using Mocha, Chai, Sinon, and request-promise. It provides a reusable API client, robust test suite, and a clear structure for scalable HTTP endpoint validation.

## Features

- TypeScript-first API automation
- Modular API client with GET, POST, PUT, DELETE methods
- Mocha/Chai/Sinon for expressive, maintainable tests
- JSON-based service configuration
- Extensible for new endpoints and custom logic
- Mochawesome HTML reporting

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (v6 or higher)

## Project Structure

```
APIAutomation/
├── src/
│   └── apiClient.ts         # API client class with HTTP methods (GET, POST, PUT, DELETE)
├── test/
│   └── apiClient.spec.ts    # Mocha/Chai/Sinon tests for ApiClient
├── config/
│   └── services.json        # API endpoints/services configuration
├── mochawesome-report/      # HTML/JSON test reports (auto-generated)
├── package.json             # Project configuration and dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## Setup

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd APIAutomation
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration

- Edit `config/services.json` to define your API endpoints or service details.
- Update `src/apiClient.ts` to extend or customize the API client as needed.

## Usage

The `ApiClient` class provides methods for making HTTP requests:

```typescript
import { ApiClient } from './src/apiClient';

const apiClient = new ApiClient('https://api.example.com');
const response = await apiClient.get('/users/1');
```

**Available methods:**
- `get(endpoint, headers?)`
- `post(endpoint, body, headers?)`
- `put(endpoint, body, headers?)`
- `delete(endpoint, headers?)`

## Running Tests

To run the test suite with Mocha:
```bash
npx mocha -r ts-node/register test/**/*.spec.ts
```

Or use the npm script:
```bash
npm test
```

Test results are output in the console and as a Mochawesome HTML report in `mochawesome-report/mochawesome.html`.

## Available Scripts

- `npm start`      - Run the example using ts-node
- `npm run build`  - Compile TypeScript to JavaScript
- `npm run dev`    - Run with auto-reload on file changes (if configured)
- `npm test`       - Run the Mocha test suite

## Extending the Framework

- Add new methods to `ApiClient` for custom HTTP logic or authentication.
- Add more test files in the `test/` directory to cover additional endpoints or scenarios.
- Update `services.json` to manage new or updated API endpoints.

## Reporting

- Test runs generate a Mochawesome HTML report at `mochawesome-report/mochawesome.html` for easy review and sharing.

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.
