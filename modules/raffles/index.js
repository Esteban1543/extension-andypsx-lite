export const definition = {
  id: "raffles",
  name: "Raffles",
  description:
    "Participa en raffles sin contraseña y con todos los requisitos en verde; los requisitos pendientes se vigilan hasta cumplirse. Esperas aleatorias y clics humanos.",
  matches: ["/*"],
  defaultEnabled: true,
  hasContent: true,
  defaultSettings: {
    trustedClicks: true,
  },
};
