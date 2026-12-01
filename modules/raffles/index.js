export const definition = {
  id: "raffles",
  name: "Raffles",
  description:
    "Participa en raffles sin contraseña y con todos los requisitos en verde, con esperas aleatorias y clics humanos.",
  matches: ["/*"],
  defaultEnabled: true,
  hasContent: true,
  defaultSettings: {
    trustedClicks: true,
  },
};
