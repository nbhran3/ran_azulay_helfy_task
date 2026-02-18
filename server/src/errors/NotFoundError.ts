export class NotFoundError extends Error {
  constructor(
    message: string,
    public readonly resource?: string,
    public readonly id?: number,
  ) {
    super(message);
    this.name = "NotFoundError";
  }
}
