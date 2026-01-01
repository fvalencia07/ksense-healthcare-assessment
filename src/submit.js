export async function submitResults(results, apiKey) {
  const response = await fetch(
    'https://assessment.ksensetech.com/api/submit-assessment',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
      body: JSON.stringify(results)
    }
  );

  return await response.json();
}