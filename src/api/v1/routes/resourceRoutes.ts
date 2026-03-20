import express, { Router } from "express";
import { getResource, createResourceController } from "../controllers/resourceController";

const resourcesRoutes = express.Router();

/**
 * @openapi
 * /resources/{id}:
 *   get:
 *     summary: Retrieve a specific resource by its ID
 *     tags: [Resources]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the resource
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Resource found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     title:
 *                       type: string
 *                     type:
 *                       type: string
 *                     url:
 *                       type: string
 *                     description:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *       '400':
 *         description: Bad request - invalid ID format (must be a number)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
resourcesRoutes.get("/:id", getResource);

/**
 * @openapi
 * /resources:
 *   post:
 *     summary: Create a new resource
 *     tags: [Resources]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - url
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 description: The title of the resource
 *               type:
 *                 type: string
 *                 enum: [article, video, tutorial, documentation]
 *                 description: The type of resource
 *               url:
 *                 type: string
 *                 format: uri
 *                 description: The URL of the resource
 *               description:
 *                 type: string
 *                 description: A detailed description of the resource
 *     responses:
 *       '201':
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     title:
 *                       type: string
 *                     type:
 *                       type: string
 *                     url:
 *                       type: string
 *                     description:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *       '400':
 *         description: Bad request - missing or invalid required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
resourcesRoutes.post("/", createResourceController);

export default resourcesRoutes;
