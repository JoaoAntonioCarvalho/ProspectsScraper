// Brazilian cities with coordinates and approximate search radius (meters).
// radius represents how wide the city metro area is for search purposes.

const cities = [
  // ── Southeast ──────────────────────────────────────────────────────────────
  { name: 'São Paulo',              state: 'SP', lat: -23.5505, lng: -46.6333, radius: 30000 },
  { name: 'Campinas',               state: 'SP', lat: -22.9056, lng: -47.0608, radius: 15000 },
  { name: 'Guarulhos',              state: 'SP', lat: -23.4543, lng: -46.5330, radius: 12000 },
  { name: 'São Bernardo do Campo',  state: 'SP', lat: -23.6939, lng: -46.5650, radius: 10000 },
  { name: 'Santo André',            state: 'SP', lat: -23.6639, lng: -46.5383, radius: 10000 },
  { name: 'Osasco',                 state: 'SP', lat: -23.5325, lng: -46.7919, radius: 9000  },
  { name: 'Ribeirão Preto',         state: 'SP', lat: -21.1704, lng: -47.8103, radius: 13000 },
  { name: 'São José dos Campos',    state: 'SP', lat: -23.1896, lng: -45.8841, radius: 12000 },
  { name: 'Sorocaba',               state: 'SP', lat: -23.5015, lng: -47.4526, radius: 12000 },
  { name: 'Jundiaí',                state: 'SP', lat: -23.1864, lng: -46.8980, radius: 10000 },
  { name: 'Piracicaba',             state: 'SP', lat: -22.7253, lng: -47.6492, radius: 10000 },
  { name: 'Mogi das Cruzes',        state: 'SP', lat: -23.5228, lng: -46.1871, radius: 10000 },
  { name: 'Santos',                 state: 'SP', lat: -23.9618, lng: -46.3322, radius: 10000 },
  { name: 'Carapicuíba',            state: 'SP', lat: -23.5228, lng: -46.8350, radius: 8000  },
  { name: 'Bauru',                  state: 'SP', lat: -22.3246, lng: -49.0697, radius: 10000 },
  { name: 'Limeira',                state: 'SP', lat: -22.5641, lng: -47.4014, radius: 9000  },
  { name: 'São José do Rio Preto',  state: 'SP', lat: -20.8198, lng: -49.3794, radius: 11000 },
  { name: 'Franca',                 state: 'SP', lat: -20.5386, lng: -47.4008, radius: 9000  },

  { name: 'Rio de Janeiro',         state: 'RJ', lat: -22.9068, lng: -43.1729, radius: 25000 },
  { name: 'Niterói',                state: 'RJ', lat: -22.8844, lng: -43.1044, radius: 10000 },
  { name: 'Duque de Caxias',        state: 'RJ', lat: -22.7856, lng: -43.3117, radius: 10000 },
  { name: 'Nova Iguaçu',            state: 'RJ', lat: -22.7592, lng: -43.4511, radius: 10000 },
  { name: 'Belford Roxo',           state: 'RJ', lat: -22.7642, lng: -43.3997, radius: 8000  },
  { name: 'Campos dos Goytacazes',  state: 'RJ', lat: -21.7491, lng: -41.3244, radius: 10000 },
  { name: 'Petrópolis',             state: 'RJ', lat: -22.5054, lng: -43.1791, radius: 9000  },
  { name: 'Volta Redonda',          state: 'RJ', lat: -22.5231, lng: -44.0997, radius: 9000  },

  { name: 'Belo Horizonte',         state: 'MG', lat: -19.9191, lng: -43.9386, radius: 20000 },
  { name: 'Contagem',               state: 'MG', lat: -19.9317, lng: -44.0536, radius: 10000 },
  { name: 'Uberlândia',             state: 'MG', lat: -18.9188, lng: -48.2769, radius: 13000 },
  { name: 'Juiz de Fora',           state: 'MG', lat: -21.7642, lng: -43.3503, radius: 11000 },
  { name: 'Betim',                  state: 'MG', lat: -19.9681, lng: -44.1983, radius: 10000 },
  { name: 'Montes Claros',          state: 'MG', lat: -16.7286, lng: -43.8617, radius: 10000 },
  { name: 'Ribeirão das Neves',     state: 'MG', lat: -19.7658, lng: -44.0878, radius: 8000  },
  { name: 'Uberaba',                state: 'MG', lat: -19.7481, lng: -47.9319, radius: 10000 },

  { name: 'Vitória',                state: 'ES', lat: -20.3222, lng: -40.3381, radius: 10000 },
  { name: 'Serra',                  state: 'ES', lat: -20.1286, lng: -40.3075, radius: 10000 },
  { name: 'Vila Velha',             state: 'ES', lat: -20.3297, lng: -40.2919, radius: 9000  },
  { name: 'Cariacica',              state: 'ES', lat: -20.2636, lng: -40.4197, radius: 9000  },

  // ── South ──────────────────────────────────────────────────────────────────
  { name: 'Curitiba',               state: 'PR', lat: -25.4284, lng: -49.2733, radius: 18000 },
  { name: 'Londrina',               state: 'PR', lat: -23.3045, lng: -51.1696, radius: 12000 },
  { name: 'Maringá',                state: 'PR', lat: -23.4273, lng: -51.9375, radius: 10000 },
  { name: 'Ponta Grossa',           state: 'PR', lat: -25.0945, lng: -50.1633, radius: 10000 },
  { name: 'Cascavel',               state: 'PR', lat: -24.9578, lng: -53.4595, radius: 10000 },
  { name: 'Foz do Iguaçu',          state: 'PR', lat: -25.5478, lng: -54.5882, radius: 9000  },

  { name: 'Porto Alegre',           state: 'RS', lat: -30.0346, lng: -51.2177, radius: 18000 },
  { name: 'Caxias do Sul',          state: 'RS', lat: -29.1678, lng: -51.1794, radius: 12000 },
  { name: 'Pelotas',                state: 'RS', lat: -31.7654, lng: -52.3376, radius: 11000 },
  { name: 'Canoas',                 state: 'RS', lat: -29.9178, lng: -51.1839, radius: 9000  },
  { name: 'Santa Maria',            state: 'RS', lat: -29.6842, lng: -53.8069, radius: 10000 },

  { name: 'Florianópolis',          state: 'SC', lat: -27.5954, lng: -48.5480, radius: 12000 },
  { name: 'Joinville',              state: 'SC', lat: -26.3044, lng: -48.8487, radius: 12000 },
  { name: 'Blumenau',               state: 'SC', lat: -26.9194, lng: -49.0661, radius: 10000 },
  { name: 'Chapecó',                state: 'SC', lat: -27.1005, lng: -52.6156, radius: 9000  },
  { name: 'São José',               state: 'SC', lat: -27.5950, lng: -48.6453, radius: 9000  },

  // ── Northeast ──────────────────────────────────────────────────────────────
  { name: 'Salvador',               state: 'BA', lat: -12.9714, lng: -38.5014, radius: 20000 },
  { name: 'Feira de Santana',       state: 'BA', lat: -12.2664, lng: -38.9663, radius: 12000 },
  { name: 'Vitória da Conquista',   state: 'BA', lat: -14.8661, lng: -40.8446, radius: 10000 },
  { name: 'Camaçari',               state: 'BA', lat: -12.6989, lng: -38.3239, radius: 9000  },

  { name: 'Fortaleza',              state: 'CE', lat: -3.7172,  lng: -38.5433, radius: 20000 },
  { name: 'Caucaia',                state: 'CE', lat: -3.7361,  lng: -38.6583, radius: 10000 },
  { name: 'Juazeiro do Norte',      state: 'CE', lat: -7.2100,  lng: -39.3150, radius: 10000 },

  { name: 'Recife',                 state: 'PE', lat: -8.0578,  lng: -34.8829, radius: 18000 },
  { name: 'Jaboatão dos Guararapes',state: 'PE', lat: -8.1128,  lng: -35.0019, radius: 10000 },
  { name: 'Olinda',                 state: 'PE', lat: -8.0089,  lng: -34.8553, radius: 8000  },
  { name: 'Caruaru',                state: 'PE', lat: -8.2844,  lng: -35.9761, radius: 9000  },

  { name: 'Natal',                  state: 'RN', lat: -5.7945,  lng: -35.2110, radius: 14000 },
  { name: 'Mossoró',                state: 'RN', lat: -5.1875,  lng: -37.3444, radius: 9000  },

  { name: 'Maceió',                 state: 'AL', lat: -9.6658,  lng: -35.7350, radius: 14000 },

  { name: 'São Luís',               state: 'MA', lat: -2.5307,  lng: -44.3068, radius: 16000 },
  { name: 'Imperatriz',             state: 'MA', lat: -5.5258,  lng: -47.4919, radius: 9000  },

  { name: 'Teresina',               state: 'PI', lat: -5.0892,  lng: -42.8019, radius: 14000 },

  { name: 'João Pessoa',            state: 'PB', lat: -7.1195,  lng: -34.8450, radius: 13000 },
  { name: 'Campina Grande',         state: 'PB', lat: -7.2306,  lng: -35.8811, radius: 11000 },

  { name: 'Aracaju',                state: 'SE', lat: -10.9472, lng: -37.0731, radius: 12000 },

  // ── Center-West ────────────────────────────────────────────────────────────
  { name: 'Brasília',               state: 'DF', lat: -15.7801, lng: -47.9292, radius: 20000 },
  { name: 'Goiânia',                state: 'GO', lat: -16.6864, lng: -49.2643, radius: 18000 },
  { name: 'Aparecida de Goiânia',   state: 'GO', lat: -16.8236, lng: -49.2439, radius: 10000 },
  { name: 'Campo Grande',           state: 'MS', lat: -20.4697, lng: -54.6201, radius: 14000 },
  { name: 'Dourados',               state: 'MS', lat: -22.2211, lng: -54.8050, radius: 9000  },
  { name: 'Cuiabá',                 state: 'MT', lat: -15.6014, lng: -56.0979, radius: 13000 },

  // ── North ──────────────────────────────────────────────────────────────────
  { name: 'Manaus',                 state: 'AM', lat: -3.1019,  lng: -60.0250, radius: 18000 },
  { name: 'Belém',                  state: 'PA', lat: -1.4558,  lng: -48.5044, radius: 16000 },
  { name: 'Ananindeua',             state: 'PA', lat: -1.3653,  lng: -48.3722, radius: 9000  },
  { name: 'Porto Velho',            state: 'RO', lat: -8.7612,  lng: -63.9004, radius: 11000 },
  { name: 'Macapá',                 state: 'AP', lat: 0.0349,   lng: -51.0694, radius: 10000 },
  { name: 'Rio Branco',             state: 'AC', lat: -9.9754,  lng: -67.8249, radius: 10000 },
  { name: 'Palmas',                 state: 'TO', lat: -10.2491, lng: -48.3243, radius: 10000 },
  { name: 'Boa Vista',              state: 'RR', lat: 2.8235,   lng: -60.6758, radius: 10000 },
];

module.exports = cities;
