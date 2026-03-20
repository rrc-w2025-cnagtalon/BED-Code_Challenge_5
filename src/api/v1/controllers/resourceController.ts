import { Request, RequestHandler, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { getResourceById, createResourceService } from "../services/resourceService";

// get resource by ID
export const getResource = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ message: "Invalid ID format. ID must be a number."});
    }

    const resource = getResourceById(id);

    if (!resource) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Resource not found" });
        return;
    }

    res.status(HTTP_STATUS.OK).json({ message: "Resource retrieved", data: resource});
};

export const createResourceController: RequestHandler = (req, res) => {
    const {title, type, url, description} = req.body;


    if (!title || !type || !url) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ 
            message: "Missing required field: title, type, and url are required" 
        });
        return;
    }

    //check for missing description
    if (!description) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: description"
        });
        return;
    }

    const newResource = createResourceService(title, type, url, description);

    res.status(HTTP_STATUS.CREATED).json({message: "Resource created", data: newResource});
};
