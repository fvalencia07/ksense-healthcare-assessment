import { processPatients } from './patientService.js';
import { submitResults } from './submit.js';

const API_KEY = process.env.API_KEY || 'PUT_YOUR_API_KEY_HERE';

async function main() {
  try {
    const results = await processPatients('ak_22cc3bb97a118c8da1ea88b6c4ce4aa118925cf0a493d69a');
    console.log('Resultados calculados:', results);

    const response = await submitResults(results, 'ak_22cc3bb97a118c8da1ea88b6c4ce4aa118925cf0a493d69a'
);
    console.log('Respuesta del assessment:', response);

  } catch (error) {
    console.error('Error general:', error.message);
  }
}

main();
