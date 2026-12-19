// Each route gets a distinct astronomical motion. Landing and About keep their existing scenes.
export const worlds = {
  '/projects': 'rings',
  '/research': 'spiral',
  '/experience': 'comet',
  '/open-source': 'constellation',
  '/skills': 'orbits',
  '/learning': 'phases',
  '/contact': 'transmission',
  '/apply': 'launch',
  '/resume': 'compass',
  '/projects/agentiq': 'neurons',
  '/projects/repopilot': 'slingshot',
  '/projects/intelligentquery': 'singularity',
  '/projects/apiforge': 'station',
  '/projects/amanatvote': 'shield',
  '/projects/rul-lstm': 'pulsar',
  '/projects/autobugfix': 'radar',
  '/projects/docspace': 'atlas',
  '/projects/openresearch': 'binary',
  '/projects/aether': 'helix',
};

export function worldFor(path) {
  const key = path.toLowerCase().replace(/\/+$/, '');
  if (!key || key === '/about') return null;
  return worlds[key] ?? 'eclipse';
}
