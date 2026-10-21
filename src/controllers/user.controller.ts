import { User } from '../models/user.js';
import type { Request, Response } from 'express';

export const getUserByEmail = async (req: Request, res: Response) => {
  const userEmail = req.body.emailId as string;
  try {
    const users = await User.find({ emailId: userEmail });
    if (users.length === 0) {
      res.status(404).send('User not found');
      return;
    } else {
      res.send(users);
    }
  } catch (error) {
    res.status(400).send('Error retrieving user: ' + (error as Error).message);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).send('User not found');
    }

    res.send(user);
  } catch (error) {
    res.status(400).send('Error retrieving user: ' + (error as Error).message);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.body.userId as string;
  try {
    await User.findByIdAndDelete(userId);

    res.send('User deleted successfully');
  } catch (error) {
    res.status(400).send('Something went wrong ' + (error as Error).message);
  }
};

export const getFeed = async (req: Request, res: Response) => {
  try {
    const feed = await User.find({});
    res.send(feed);
  } catch (error) {
    res.status(400).send('Error retrieving feed: ' + (error as Error).message);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const userId = req.params.userId;
  // const emailId = req.body.emailId as string;
  const data = req.body;

  try {
    const ALLOWED_UPDATES = ['age', 'gender', 'photoUrl', 'about', 'skills'];

    const isValidOperation = Object.keys(data).every((update) => ALLOWED_UPDATES.includes(update));
    if (!isValidOperation) {
      return res.status(400).send('Invalid updates!');
    }
    if (data?.skills?.length > 10) {
      return res.status(400).send('Skills cannot be more than 10');
    }
    const user = await User.findByIdAndUpdate(userId, data, { new: true, runValidators: true });
    // const user = await User.findByIdAndUpdate(userId, data, { returnDocument: 'after' });
    // const user = await User.findOneAndUpdate({ emailId: emailId }, data, { new: true });
    res.send('User updated successfully: ' + user);
  } catch (error) {
    res.status(400).send('Something went wrong ' + (error as Error).message);
  }
};
