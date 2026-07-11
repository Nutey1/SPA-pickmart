export interface MailerAttributeCreate {
  refreshCode: string;
  expiresAt: Date;
  user_id: number;
}
