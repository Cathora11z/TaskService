
const providerMiddleware = (req, res, next) => {

    if (!req.user || req.user.role !== "provider") {
        return res.status(403).json({
            message: "Access denied. Providers only."
        });
    }

    next();
};

module.exports = providerMiddleware;
