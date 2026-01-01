export function parseBloodPressure(bp) {
  if (!bp || typeof bp !== 'string') return null;
  const match = bp.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (!match) return null;
  return {
    systolic: Number(match[1]),
    diastolic: Number(match[2])
  };
}

export function parseNumber(value) {
  if (value === null || value === undefined) return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}
