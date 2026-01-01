export function bloodPressureRisk(bp) {
  if (!bp) return 0;

  const { systolic, diastolic } = bp;

  // Stage 2
  if (systolic >= 140 || diastolic >= 90) return 4;

  // Stage 1
  if (
    (systolic >= 130 && systolic <= 139) ||
    (diastolic >= 80 && diastolic <= 89)
  ) {
    return 3;
  }

  // Elevated
  if (
    systolic >= 120 &&
    systolic <= 129 &&
    diastolic < 80
  ) {
    return 2;
  }

  // Normal
  if (systolic < 120 && diastolic < 80) return 1;

  return 0;
}

export function temperatureRisk(temp) {
  if (temp === null) return 0;
  if (temp >= 101) return 2;      // fiebre alta
  if (temp >= 99.6) return 1;     // fiebre baja
  return 0;
}

export function ageRisk(age) {
  if (age === null) return 0;
  if (age > 65) return 2;
  if (age >= 0) return 1;
  return 0;
}