module.exports = {
  networks: {
    development: {
      host: "127.0.0.1", // Localhost (default: none)
      port: 7545, // Match with Ganache GUI port
      network_id: "*", // Any network
    },
  },

  compilers: {
    solc: {
      version: "0.8.0", // Make sure this matches your contract version
    },
  },
};
