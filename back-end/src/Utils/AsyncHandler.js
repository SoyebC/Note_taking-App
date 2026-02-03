const AsyncHandler = (Handler) => {
  return (req, res, next) => {
    Promise.resolve(Handler(req, res, next)).catch(next);
  };
};

export default AsyncHandler;
