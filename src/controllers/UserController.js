import User from '../models/User.js';

class UserController {
  static async createUser(req, res) {
    try {
      const { name, email } = req.body; // destructuring
      const user = await User.create({ name, email });
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default UserController;