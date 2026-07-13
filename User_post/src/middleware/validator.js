export function validator(func){
    return (req, res, next) => {
        const {error} = func(req.body);
        console.log(error)
        if(error){
            throw new ApiError(error.details[0]?.message, 422);
        };
        next();
    };
};