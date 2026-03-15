import dotenv from "dotenv"

export class EnvConfig {
  private static instance: EnvConfig;
  public readonly PORT: number;
  public readonly UPLOAD_DIR: string;

  private constructor() {
    dotenv.config();

    this.PORT = parseInt(process.env.PORT || "", 10);
    this.UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
    this.validate();
  }

  public static getInstance(): EnvConfig {
    if(!EnvConfig.instance){
      EnvConfig.instance = new EnvConfig();
    }
    return EnvConfig.instance;
  }

  private validate(){
    if (!this.PORT || Number.isNaN(this.PORT)) {
      throw new Error("Invalid PORT value in environment variables");
    }

    if (!this.UPLOAD_DIR) {
      throw new Error("UPLOAD_DIR is required in environment variables");
    }
  }

}