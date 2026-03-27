/**
 * Gaussian Plume Dispersion Model (Pasquill-Gifford)
 * Optimized for real-time visualization in specialized 2D/3D maps.
 */

export interface PlumePoint {
  lat: number;
  lng: number;
  concentration: number;
}

export const simulatePlume = (
  sourceLat: number,
  sourceLng: number,
  pollutionLevel: number,
  windSpeed: number,
  windDeg: number,
  steps: number = 20
): PlumePoint[] => {
  const points: PlumePoint[] = [];
  const windRad = (windDeg * Math.PI) / 180;
  
  // Dispersion coefficients (Stability Class C - Slightly Unstable)
  const ay = 0.22;
  const az = 0.20;

  for (let i = 1; i <= steps; i++) {
    const x = i * 200; // Distance downstream in meters
    const sigmaY = ay * x * Math.pow(1 + 0.0001 * x, -0.5);
    const sigmaZ = az * Math.pow(1 + 0.0001 * x, 0.5);

    // Lateral spread steps
    for (let j = -2; j <= 2; j++) {
      const y = j * sigmaY * 0.5;
      
      // Basic Gaussian Plume Equation (Ground Level, Centerline)
      const concentration = (pollutionLevel / (Math.PI * sigmaY * sigmaZ * (windSpeed || 1))) * 
                           Math.exp(-0.5 * (Math.pow(y/sigmaY, 2)));

      // Convert local (x, y) to (lat, lng)
      const dLat = (x * Math.cos(windRad) - y * Math.sin(windRad)) / 111320;
      const dLng = (x * Math.sin(windRad) + y * Math.cos(windRad)) / (111320 * Math.cos(sourceLat * Math.PI / 180));

      points.push({
        lat: sourceLat + dLat,
        lng: sourceLng + dLng,
        concentration: Math.max(0, concentration * 1000)
      });
    }
  }

  return points;
};
