/* eslint-disable */
module.exports = (client) => require('axios-mock-server')([
  {
    path: '/products/_productId',
    methods: require('./products/_productId')
  },
  {
    path: '/_products',
    methods: require('./_products')
  }
], client, '')
