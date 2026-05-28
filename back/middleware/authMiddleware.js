import jwt from 'jsonwebtoken';
import expressAsyncHandler from 'express-async-handler';
import User from '../models/userModel.js';

export const isAuth = expressAsyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith('Bearer')) {
    res.status(401).send({ message: 'No token' });
    return;
  }
  const token = authorization.slice(7);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded._id);
    if (!req.user) {
      res.status(401).send({ message: 'User not found' });
      return;
    }
    next();
  } catch (error) {
    res.status(401).send({ message: 'Invalid token' });
  }
});
