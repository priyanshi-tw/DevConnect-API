import type { Request, Response } from 'express';
import { validateSingupData } from '../utils/validation.js';
import bcrypt from 'bcrypt';
import { User } from '../models/user.js';
import jwt from 'jsonwebtoken';

export const signup = async (req: Request, res: Response) => {
  try {
    validateSingupData(req);
    const { password, firstName, lastName, emailId } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed Password:', hashedPassword);
    // req.body.password = hashedPassword;
    const user = new User({
      firstName: firstName,
      lastName: lastName,
      emailId: emailId,
      password: hashedPassword,
    });
    await user.save();
    res.send('User created successfully');
  } catch (error) {
    res.status(400).send('Error creating user: ' + (error as Error).message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { emailId, password } = req.body;

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      return res.status(404).send('Invalid credentials');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (isPasswordValid) {
      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET!);
      console.log('Generated Token:', token);
      res.cookie('token', token);
      res.send('Login successful');
    } else {
      res.status(400).send('Invalid credentials');
    }
  } catch (error) {
    res.status(400).send('Error logging in: ' + (error as Error).message);
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = res.locals.userId;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    res.send(user);
  } catch (error) {
    res.status(400).send('Error retrieving profile: ' + (error as Error).message);
  }
};
