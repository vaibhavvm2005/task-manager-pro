import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'antigravity_secret_key_123', {
    expiresIn: '30d',
  });
};

export default generateToken;
