const { MercadoPagoConfig, Preference } = require("mercadopago");

const client = new MercadoPagoConfig({
  accessToken: process.env.ACCESS_TOKEN_MP,
});

const preference = new Preference(client);

const createPreference = async (title, amount, quantity) => {
  const prefer = await preference.create({
    body: {
      payment_methods: {
        excluded_payment_methods: [
          {
            id: "bolbradesco",
          },
          {
            id: "pec",
          },
        ],
        excluded_payment_types: [],
        installments: 5,
      },
      items: [
        {
          title: title,
          quantity: quantity,
          unit_price: amount, //em double
        },
      ],
    },
  });

  return prefer;
};

module.exports = createPreference;
