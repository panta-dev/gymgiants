import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'gymgiants_jwt_secret_default_2026';

export function signToken(payload, expiresIn = '7d') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}
