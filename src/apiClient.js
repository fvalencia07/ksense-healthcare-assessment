const BASE_URL = 'https://assessment.ksensetech.com/api';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function apiFetch(endpoint, apiKey, retries = 5) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'x-api-key': apiKey
      }
    });

    if ([429, 500, 503].includes(response.status)) {
      throw new Error(`Retryable error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    if (retries > 0) {
      const delay = (6 - retries) * 800;
      console.warn(`⚠️ ${error.message} → retry en ${delay}ms`);
      await sleep(delay);
      return apiFetch(endpoint, apiKey, retries - 1);
    }

    console.error(`❌ Página falló definitivamente: ${endpoint}`);
    return null; // 🔴 NO abortamos todo
  }
}
