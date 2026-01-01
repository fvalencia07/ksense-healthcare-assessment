import { apiFetch } from './apiClient.js';
import { parseBloodPressure, parseNumber } from './validators.js';
import { bloodPressureRisk, temperatureRisk, ageRisk } from './riskCalculator.js';

export async function processPatients(apiKey) {
  let page = 1;
  const limit = 5;

  const highRisk = [];
  const fever = [];
  const dataIssues = [];

  while (true) {
    const response = await apiFetch(`/patients?page=${page}&limit=${limit}`, apiKey);

    if (!response) {
    page++;
    continue;
  }

    const patients = response?.data || [];

    if (patients.length === 0) break;

    for (const p of patients) {
      const id = p.patient_id;

      const bp = parseBloodPressure(p.blood_pressure);
      const temp = parseNumber(p.temperature);
      const age = parseNumber(p.age);

      // 🔎 Data quality issues
      const hasDataIssue =
  p.blood_pressure && !bp ||
  p.temperature !== undefined && temp === null ||
  p.age !== undefined && age === null;

     if (hasDataIssue) {
  dataIssues.push(id);
}

      const risk =
        bloodPressureRisk(bp) +
        temperatureRisk(temp) +
        ageRisk(age);

      if (risk >= 4) {
        highRisk.push(id);
      }

     if (typeof p.temperature === 'number' && temp >= 99.6) {
  fever.push(id);
}
    }

    // paginación
    if (!response.pagination?.hasNext) break;

    page++;
    await new Promise(r => setTimeout(r, 300)); // rate limit safety
  }

  return {
    high_risk_patients: [...new Set(highRisk)],
    fever_patients: [...new Set(fever)],
    data_quality_issues: [...new Set(dataIssues)]
  };
}
