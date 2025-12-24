
module.exports = (err, req, res, next) => {
    console.error(err);

    if (err.name ==="ZodError"){
        return res.status(400).json({
            success:false,
            errors: err.issues.map(issue => ({
                field: issue.path[0],
                message: issue.message
            }))
        });
    }

    res.status(err.status || 500).json({
        success:false,
        message: err.message || "internal server error",
    });
};