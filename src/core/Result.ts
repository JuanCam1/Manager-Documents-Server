

export class Result<T> {
  public isSuccess: boolean;
  public error?: string;
  public value?: T;

  private constructor(isSuccess: boolean, value?: T, error?:string) {
    this.isSuccess = isSuccess;
    this.value = value;
    this.error = error;
  }

  static ok<T>(value:T){
    return new Result<T>(true, value);
  }

  static fail<T>(error:string){
    return new Result<T>(false, undefined, error);
  }
}