export function globalErrorHandle(err, _req, res, _next){

    const customErr = {
        statusCode: err.status ? err.status : 500,
        message: err.message ? err.message : 'Internal server error'
    };
    return  res.status(customErr.statusCode).json(customErr);
};