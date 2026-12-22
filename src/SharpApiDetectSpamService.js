const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for detecting spam content in text using SharpAPI.com
 */
class SharpApiDetectSpamService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiDetectSpamService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Parses the provided text for any possible spam content.
   *
   * @param {string} text
   * @returns {Promise<string>} - The status URL.
   */
  async detectSpam(text) {
    const data = { content: text };
    const response = await this.makeRequest('POST', '/content/detect_spam', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiDetectSpamService };