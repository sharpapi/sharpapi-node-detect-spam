![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Spam Detector API for Node.js

## 🚫 Detect spam and unwanted content — powered by SharpAPI AI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-detect-spam.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-spam)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-detect-spam.svg)](LICENSE)

**SharpAPI Spam Detector** analyzes text content to identify spam, promotional content, and low-quality submissions. Essential for content moderation, form protection, and maintaining community standards.

Learn more about the [Spam Detector API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/spam-detector) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Error Handling](#error-handling)
7. [Use Cases](#use-cases)
8. [API Endpoint](#api-endpoint)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-detect-spam
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiDetectSpamService } = require('@sharpapi/sharpapi-node-detect-spam');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiDetectSpamService(apiKey);

const text = 'CLICK HERE NOW!!! FREE MONEY!!! LIMITED TIME OFFER!!!';

async function processText() {
  try {
    // Submit processing job
    const statusUrl = await service.detectSpam(text);
    console.log('Job submitted. Status URL:', statusUrl);

    // Fetch results (polls automatically until complete)
    const result = await service.fetchResults(statusUrl);
    console.log('Result:', result.getResultJson());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

processText();
```

---

## API Documentation

### Methods

The service provides methods for processing content asynchronously. All methods return a status URL for polling results.

#### `detectSpam(text)`

**Parameters:**
- `text` (string, required): The text to scan for spam

For complete API specifications, see the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsVk).

### Response Format

The API returns structured JSON data. Response format varies by endpoint - see documentation for details.

---

## Examples

### Basic Example

```javascript
const { SharpApiDetectSpamService } = require('@sharpapi/sharpapi-node-detect-spam');

const service = new SharpApiDetectSpamService(process.env.SHARP_API_KEY);

// Customize polling timeout if needed (seconds)
service.apiJobStatusPollingWait = 180;  // Wait up to 3 minutes

// Use the service
// ... (implementation depends on specific service)
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/ai/content-marketing-automation/spam-detector).

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. `fetchResults()` resolves for failed jobs too, so check `job.getStatus()`; it throws a 408 when polling times out.

---

## Use Cases

- **Content Moderation**: Filter spam in comments and reviews
- **Form Protection**: Validate user submissions
- **Email Filtering**: Identify spam in contact forms
- **Community Management**: Keep forums clean from spam
- **User-Generated Content**: Quality control for submissions
- **API Protection**: Prevent spam API usage

---

## API Endpoint

**POST** `/content/detect_spam`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsVk)
- [Product Page](https://sharpapi.com/en/catalog/ai/content-marketing-automation/spam-detector)

---

## Related Packages

- [@sharpapi/sharpapi-node-detect-profanities](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-profanities)
- [@sharpapi/sharpapi-node-detect-emails](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-emails)
- [@sharpapi/sharpapi-node-detect-urls](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-urls)

Related APIs on SharpAPI.com:

- [AI Content Detector API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/ai-content-detector)
- [Address Detector API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/address-detector)
- [Proofread & Grammar Checker API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/proofread-grammar-checker)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-detect-spam/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
