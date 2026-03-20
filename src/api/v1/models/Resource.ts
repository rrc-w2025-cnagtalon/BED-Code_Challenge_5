/**
 * @openapi
 * components:
 *   schemas:
 *     Resource:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - type
 *         - url
 *         - description
 *         - createdAt
 *       properties:
 *         id:
 *           type: integer
 *           description: The unique identifier of the resource
 *         title:
 *           type: string
 *           description: The title or name of the resource
 *         type:
 *           type: string
 *           enum: [article, video, tutorial, documentation]
 *           description: The category or type of the resource
 *         url:
 *           type: string
 *           format: uri
 *           description: The URL link to the resource
 *         description:
 *           type: string
 *           description: A detailed description of the resource content
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The timestamp when the resource was created
 */
export interface Resource {
    id: number;
    title: string;
    type: 'article' | 'video' | 'tutorial' | 'documentation';
    url: string;
    description: string;
    createdAt: string;
}