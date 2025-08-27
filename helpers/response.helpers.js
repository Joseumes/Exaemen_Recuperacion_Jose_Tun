export const responseSuccess = (res, data, status = 200) => {
    res.status(status).json({
        status: 'success',
        data: data
    });
};

export const responseError = (res, message, status = 500) => {
    res.status(status).json({
        status: 'error',
        message: message,
        data: null
    });
};