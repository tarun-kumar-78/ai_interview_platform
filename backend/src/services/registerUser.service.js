import { User } from "../models/user.model.js"
import bcrypt from 'bcryptjs'
export const registerUserService = async (user) => {
    try {
        const hashPass = await bcrypt.hash(user.password, 10);
        const createUser = User.create({
            name: user.name,
            email: user.email,
            username: user.username,
            password: hashPass,
        })
        return createUser;
    } catch (err) {
        throw err;
    }
}

export const loginService = async (user) => {
    try {
        const userFromDb = await User.findOne({ username: user.username }).select('+password');
        if (!userFromDb) {
            throw new Error("Invalid username or password");
        }
        const isMatch = await bcrypt.compare(user.password, userFromDb.password);
        if (!isMatch) {
            throw new Error("Password is incorrect");
        }
        const { password, ...userWithoutPassword } = userFromDb._doc;
        return userWithoutPassword;
    } catch (err) {
        throw err;
    }

}
