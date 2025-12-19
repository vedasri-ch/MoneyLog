module.exports = {
  secret: process.env.JWT_SECRET || 'fallback_secret_change_in_production',
  expiresIn: '7d',
  issuer: 'moneylog',
  audience: 'moneylog-users'
};