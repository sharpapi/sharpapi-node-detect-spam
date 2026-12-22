const { SharpApiDetectSpamService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiDetectSpamService', () => {
  test('posts the text to /content/detect_spam and returns the status URL', async () => {
    const service = new SharpApiDetectSpamService('test-api-key');
    const response = { data: { status_url: 'https://sharpapi.com/api/v1/job/status/abc' } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.detectSpam('CLICK HERE NOW!!! FREE MONEY!!!');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/detect_spam', { content: 'CLICK HERE NOW!!! FREE MONEY!!!' });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiDetectSpamService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-detect-spam/${version}`);
  });
});
