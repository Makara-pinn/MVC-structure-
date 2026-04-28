import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const UserModel = mongoose.model('User', userSchema);

class User {
  constructor(data) {
    this.data = data;
  }

  static async create(userData) {
    try {
      const { name, email } = userData; // destructuring
      const user = new UserModel({ name, email });
      await user.save();
      return user;
    } catch (error) {
      throw error;
    }
  }
}

export default User;