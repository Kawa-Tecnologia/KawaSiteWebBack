const { default: axios } = require("axios");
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
          unit_price: amount, 
        },
      ],
    },
  });
};

const getSubscriptions = async (id, email) => {
  if (id) {
    const { data } = await axios.get(
      `https://api.mercadopago.com/preapproval/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.ACCESS_TOKEN_MP}`,
        },
      }
    );

    return data?.id;
  }
  const { data } = await axios.get(
    `https://api.mercadopago.com/preapproval/search?payer_email=${email}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.ACCESS_TOKEN_MP}`,
      },
    }
  );
  return data.results[0]?.id;;
};

const updateSubscriptions = async (id, status) => {
  await axios.put(
    `https://api.mercadopago.com/preapproval/${id}`,
    {
      status: status,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.ACCESS_TOKEN_MP}`,
      },
    }
  );
};

module.exports = { createPreference, getSubscriptions, updateSubscriptions };
