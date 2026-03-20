import { Resource } from '../models/Resource';

// Hardcoded data
let resources: Resource[] = [
    { 
        id: 1, 
        title: "Express.js Guide", 
        type: "documentation", 
        url: "https://expressjs.com/en/guide", 
        description: "Official Express.js documentation", 
        createdAt: "2026-03-19T10:00:00.000Z" 
    },
    { 
        id: 2, 
        title: "TypeScript Basics", 
        type: "video", 
        url: "https://example.com/ts-basics", 
        description: "Introduction to TypeScript", 
        createdAt: "2026-03-19T10:15:00.000Z" 
    },
    { 
        id: 3, 
        title: "REST API Design", 
        type: "article", 
        url: "https://example.com/rest-design", 
        description: "Best practices for REST API design", 
        createdAt: "2026-03-19T10:30:00.000Z" 
    },
    { 
        id: 4, 
        title: "Jest Testing Tutorial", 
        type: "tutorial", 
        url: "https://example.com/jest-tutorial", 
        description: "Complete guide to testing with Jest", 
        createdAt: "2026-03-19T10:45:00.000Z" 
    }
];

export const getResourceById = (id: number): Resource | undefined => {
    return resources.find(r => r.id === id);
};

export const createResourceService = (title: string, type: string, url: string, description: string): Resource => {
    const newResource: Resource = {
        id: resources.length + 1,
        title: title,
        type: type as 'article' | 'video' | 'tutorial' | 'documentation',
        url: url,
        description: description,
        createdAt: new Date().toISOString()
    };

    resources.push(newResource);
    return newResource;
};
