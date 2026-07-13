import { asyncHandle } from "../middleware/asyncHandle.js";
import { succesRes } from "../utils/success-response.js";
import { ApiError } from "../utils/ApiError.js";


export class BaseController{
    constructor(schema, populate){
        this.schema = schema;
        this.populate = populate;
    };

    create = asyncHandle(async (req, res) => {
        const data = await this.schema.create(req.body);
        return succesRes(res, data, 201);
    });

    findAll = asyncHandle(async (req, res) => {
        const data = await this.schema.find().populate(this.populate);
        return succesRes(res, data );
    });

    findById = asyncHandle(async (req, res) => {
        const data = await this.schema.findById(req.params.id).populate(this.populate);
        if (!data){
            throw new ApiError('Not found', 404)
        }
        return succesRes(res, data);

    });

    update = asyncHandle(async (req, res) => {
        const data = await this.schema.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (!data){
            throw new ApiError("Not found", 404);
        };

        return succesRes(res, data);
    });

    remove = asyncHandle(async (req, res) => {
        const data = await this.schema.findByIdAndDelete(req.params.id);
        if(!data){
            throw new ApiError("Not found", 404);
        };
        return succesRes(res, {});
    });
}