function logger(req, res, next) {
    console.log("Logger middleware");
    console.log(req.method, req.url);
    next();
}

export default logger;