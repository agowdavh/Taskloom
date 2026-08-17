const errorMiddleware = (error, req, res, next) => {

    console.error(error);

    // Mongoose validation error
    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message,
            statusCode: 400
        });
    }

    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID",
            statusCode: 400
        });
    }

    // Duplicate key error
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Duplicate value already exists",
            statusCode: 409
        });
    }

    // Default error
    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal Server Error",
        statusCode: error.statusCode || 500
    });
};

module.exports = errorMiddleware;