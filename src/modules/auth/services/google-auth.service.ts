import type { IUser } from "@modules/users/types";
import { OAuth2Client } from "google-auth-library";

export type userData = Pick<IUser, 'name' | 'email' | 'image' | 'googleId'>;

export interface AuthResult {
  user: userData,
  tokens: {
    accessToken: string;
    refreshToken?: string;
    expiryDate?: number;
  }
}

export interface IGoogleAuthService {
  generateAuthUrl(): string;
  handleCallback(code: string):Promise<AuthResult>
}

export class GoogleOAuthService implements IGoogleAuthService{
  private client: OAuth2Client;
  client_id:string;
  constructor(client_id:string, client_secret: string, redirectUri: string) {
    this.client_id = client_id;
    this.client = new OAuth2Client({
      client_id,
      client_secret,
      redirectUri
    });
  }

  generateAuthUrl(forceConsent = false): string {
    const client = this.client;
    return client.generateAuthUrl({
      access_type: 'offline',
      prompt: forceConsent ? "consent" : undefined,
      scope:[
        "openid",
        "profile",
        "email",
        "https://www.googleapis.com/auth/drive.file"
      ]
    });
  }

  async handleCallback(code: string): Promise<AuthResult> {
    const client = this.client;

    try {
      const { tokens } = await client.getToken(code);
      if(!tokens.id_token) throw new Error;
      const loginTicket = await client.verifyIdToken({
        idToken: tokens.id_token,
        audience: this.client_id
      });
  
      const data = loginTicket.getPayload();
      if(!data) throw new Error;
      
      return {
        user : {
          name: data.name!,
          email: data.email!,
          googleId: data.sub!,
          image: data.picture!
        },
        tokens:{
          accessToken: tokens.access_token!,
          refreshToken: tokens.refresh_token!,
          expiryDate: tokens.expiry_date!
        }
      }
    } catch (error) {
      throw error;
    }
  }
}