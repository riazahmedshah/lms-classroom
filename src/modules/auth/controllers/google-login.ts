import type { Context } from "hono";
import type { IGoogleAuthService } from "../services/google-auth.service";

export const googleCallback = (authService: IGoogleAuthService) => async(c:Context) => {
  const code = c.req.query("code");
  
} 