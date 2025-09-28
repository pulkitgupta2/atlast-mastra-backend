import {
  createMastraToolForStateSetter,
} from '@cedar-os/backend';
import { streamJSONEvent } from '../../utils/streamUtils';
import { z } from 'zod';


// Schema for zoom to node
export const ZoomToNodeSchema = z.object({
  identifier: z.string().describe('Name or path of the node to zoom to'),
});

// Schema for search and zoom
export const SearchAndZoomSchema = z.object({
  searchTerm: z.string().describe('The search term to look for in node names'),
});

// Schema for find nodes
export const FindNodesSchema = z.object({
  searchTerm: z.string().describe('The search term to look for in node names'),
});

// Schema for reset camera (empty)
export const ResetCameraSchema = z.object({});

// Schema for find path between nodes
export const FindPathSchema = z.object({
  startNode: z.string().describe('Name or path of the starting node'),
  endNode: z.string().describe('Name or path of the ending node'),
});

// Error response schema
export const ErrorResponseSchema = z.object({
  error: z.string(),
  details: z.string().optional(),
});

// Create tools using Cedar backend helpers

export const zoomToNodeTool = createMastraToolForStateSetter(
  'treeViewState',
  'zoomToNode',
  ZoomToNodeSchema,
  {
    description: 'Zoom camera to focus on a specific file or folder node',
    toolId: 'zoomToNode',
    streamEventFn: streamJSONEvent,
    errorSchema: ErrorResponseSchema,
  },
);

export const searchAndZoomTool = createMastraToolForStateSetter(
  'treeViewState',
  'searchAndZoom',
  SearchAndZoomSchema,
  {
    description: 'Search for nodes by name and zoom to the best match',
    toolId: 'searchAndZoom',
    streamEventFn: streamJSONEvent,
    errorSchema: ErrorResponseSchema,
  },
);

export const findNodesTool = createMastraToolForStateSetter(
  'treeViewState',
  'findNodes',
  FindNodesSchema,
  {
    description: 'Search for nodes by name without zooming',
    toolId: 'findNodes',
    streamEventFn: streamJSONEvent,
    errorSchema: ErrorResponseSchema,
  },
);

export const resetCameraTool = createMastraToolForStateSetter(
  'treeViewState',
  'resetCamera',
  ResetCameraSchema,
  {
    description: 'Reset camera to overview position showing the entire tree',
    toolId: 'resetCamera',
    streamEventFn: streamJSONEvent,
    errorSchema: ErrorResponseSchema,
  },
);

export const findPathTool = createMastraToolForStateSetter(
  'treeViewState',
  'findPath',
  FindPathSchema,
  {
    description: 'Find all nodes in the path between two nodes for code explanation',
    toolId: 'findPath',
    streamEventFn: streamJSONEvent,
    errorSchema: ErrorResponseSchema,
  },
);

