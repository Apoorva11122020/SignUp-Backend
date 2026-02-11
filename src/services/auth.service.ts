import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { supabase } from "../config/db";
import {
  CreateUserDTO,
  LoginDTO,
  User,
  toUserResponse,
} from "../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

class AuthService {
  async signup(userData: CreateUserDTO) {
    const { email, name, password } = userData;

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user in database
    const { data: newUser, error } = await supabase
      .from("users")
      .insert([
        {
          email,
          name,
          password: hashedPassword,
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }

    // Generate JWT token
    const token = this.generateToken(newUser.id);

    return {
      token,
      user: toUserResponse(newUser as User),
    };
  }

  async login(credentials: LoginDTO) {
    const { email, password } = credentials;

    // Find user by email
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !user) {
      throw new Error("Invalid email or password");
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    // Generate JWT token
    const token = this.generateToken(user.id);

    return {
      token,
      user: toUserResponse(user as User),
    };
  }

  /**
   * Forgot / Reset Password Flow
   */
  async createPasswordResetToken(email: string) {
    // Find user by email
    const { data: user } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    // For security, don't reveal whether the user exists
    if (!user) {
      return null;
    }

    // Generate secure random token
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

    const { error } = await supabase
      .from("users")
      .update({
        reset_token: hashedToken,
        reset_token_expires: expiresAt,
      })
      .eq("email", email);

    if (error) {
      throw new Error(`Failed to create password reset token: ${error.message}`);
    }

    return rawToken;
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const now = new Date().toISOString();

    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("reset_token", hashedToken)
      .gt("reset_token_expires", now)
      .single();

    if (error || !user) {
      throw new Error("Invalid or expired password reset token");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const { error: updateError } = await supabase
      .from("users")
      .update({
        password: hashedPassword,
        reset_token: null,
        reset_token_expires: null,
      })
      .eq("id", user.id);

    if (updateError) {
      throw new Error(`Failed to reset password: ${updateError.message}`);
    }

    return toUserResponse(user as User);
  }

  generateToken(userId: string): string {
    return jwt.sign(
      { userId },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions
    );
  }

  verifyToken(token: string): { userId: string } {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
      return decoded;
    } catch (error) {
      throw new Error("Invalid or expired token");
    }
  }
}

export default new AuthService();
