const NodeGeocoder = require("node-geocoder");
const { getDistance } = require("geolib");

// Configurações para a API do OpenStreetMap
const geocoder = NodeGeocoder({
  provider: "openstreetmap",
});

// Função para calcular a quilometragem entre dois CEPs
const calcularQuilometragem = async (cepOrigem, cepDestino) => {
  const coordenadasOrigem = await obterCoordenadasDoCEP("79008451");
  const coordenadasDestino = await obterCoordenadasDoCEP("09895750");

  // Calcular a distância entre as duas coordenadas em metros
  const distanciaEmMetros = getDistance(
    {
      latitude: coordenadasOrigem.latitude,
      longitude: coordenadasOrigem.longitude,
    },
    {
      latitude: coordenadasDestino.latitude,
      longitude: coordenadasDestino.longitude,
    }
  );

  // Converter a distância de metros para quilômetros
  const distanciaEmQuilometros = distanciaEmMetros / 1000;

  return distanciaEmQuilometros;
};

// Função para obter as coordenadas (latitude e longitude) correspondentes a um CEP usando a API do OpenStreetMap
const obterCoordenadasDoCEP = async (cep) => {
  const res = await geocoder.geocode(cep);
  if (res && res.length > 0) {
    const { latitude, longitude } = res[0];
    return { latitude, longitude };
  } else {
    throw new Error("CEP não encontrado");
  }
};

module.exports = calcularQuilometragem;
