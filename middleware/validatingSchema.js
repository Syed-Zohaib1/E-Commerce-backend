const ValidatingSchema =
  (schema, validationType = "body") =>
  async (req, res, next) => {
    try {
      let dataToValidate;

      switch (validationType) {
        case "query":
          dataToValidate = req.query;
          break;
        case "params":
          dataToValidate = req.params;
          break;
        case "body":
        default:
          dataToValidate = req.body;
          break;
      }

      const parsedData = await schema.parseAsync(dataToValidate);

      // Assign parsed data back to the appropriate request property
      if (validationType === "query") {
        req.query = parsedData;
      } else if (validationType === "params") {
        req.params = parsedData;
      } else {
        req.body = parsedData;
      }

      next();
    } catch (err) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: err.errors.map((e) => ({
          path: e.path[0],
          message: e.message,
        })),
      });
    }
  };

export default ValidatingSchema;
