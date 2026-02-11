import { supabase } from "../config/db";
import { User, toUserResponse } from "../models/User";

class UserService {
  async getUserById(userId: string) {
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !user) {
      throw new Error("User not found");
    }

    return toUserResponse(user as User);
  }

  async updateUser(userId: string, updates: { name?: string }) {
    const { data: user, error } = await supabase
      .from("users")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }

    return toUserResponse(user as User);
  }
}

export default new UserService();
