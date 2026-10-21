import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const userAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).send('Please login first');
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET!);

    if (typeof decodedToken === 'string' || !decodedToken._id) {
      return res.status(401).send('Invalid token');
    }

    res.locals.userId = decodedToken._id;
    next();
  } catch {
    return res.status(401).send('Invalid token');
  }
};
