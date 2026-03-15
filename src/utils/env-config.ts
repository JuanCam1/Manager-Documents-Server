import dotenv from "dotenv"

export class EnvConfig {
  private static instance: EnvConfig;
  public readonly PORT_SERVER: number;
  public readonly UPLOAD_DIR: string;
  public readonly DB_HOST: string;
  public readonly DB_PORT: number;
  public readonly DB_USERNAME: string;
  public readonly DB_PASSWORD: string;
  public readonly DB_NAME: string;
  public readonly DATABASE_URL: string;

  private constructor() {
    dotenv.config();

    this.PORT_SERVER = parseInt(process.env.PORT_SERVER || "", 10);
    this.UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
    this.DB_HOST = process.env.DB_HOST || "localhost";
    this.DB_PORT = parseInt(process.env.DB_PORT || "", 10);
    this.DB_USERNAME = process.env.DB_USERNAME || "root";
    this.DB_PASSWORD = process.env.DB_PASSWORD || "";
    this.DB_NAME = process.env.DB_NAME || "manager_document";
    this.DATABASE_URL = process.env.DATABASE_URL || ""
    this.validate();
  }

  public static getInstance(): EnvConfig {
    if(!EnvConfig.instance){
      EnvConfig.instance = new EnvConfig();
    }
    return EnvConfig.instance;
  }

  private validate(){
    if (!this.PORT_SERVER || Number.isNaN(this.PORT_SERVER)) {
      throw new Error("Invalid PORT_SERVER value in environment variables");
    }

    if (!this.UPLOAD_DIR) {
      throw new Error("UPLOAD_DIR is required in environment variables");
    }

    if (!this.DB_HOST) {
      throw new Error("DB_HOST is required in environment variables");
    }

    if (!this.DB_PORT || Number.isNaN(this.DB_PORT)) {
      throw new Error("Invalid DB_PORT value in environment variables");
    }

    if (!this.DB_USERNAME) {
      throw new Error("DB_USERNAME is required in environment variables");
    }

    if (!this.DB_PASSWORD) {
      throw new Error("DB_PASSWORD is required in environment variables");
    }

    if (!this.DB_NAME) {
      throw new Error("DB_NAME is required in environment variables");
    }

    if (!this.DATABASE_URL) {
      throw new Error("DATABASE_URL is required in environment variables");
    }

  }

}