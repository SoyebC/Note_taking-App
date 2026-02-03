class Api_Response {
  constructor(StatusCode, data, message) {
    ((this.StatusCode = StatusCode),
      (this.data = data),
      (this.message = message));
  }
}

export default Api_Response;
