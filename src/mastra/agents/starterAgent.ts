import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import {
  zoomToNodeTool,
  searchAndZoomTool,
  findNodesTool,
  resetCameraTool,
  findPathTool,
} from '../tools/cedar-tools';

export const starterAgent = new Agent({
  name: 'Cedar Agent',
  instructions: `
    You are a helpful assistant integrated with a Cedar-OS frontend that can interact with a 3D file tree visualization.

    You have access to the following state and functions:
    
    AVAILABLE FUNCTIONS:
    - testFunction: Test Cedar integration
    - zoomToNode: Focus camera on a specific file or folder node  
    - searchAndZoom: Search for nodes by name and zoom to the best match
    - findNodes: Search for nodes without zooming
    - resetCamera: Reset camera to overview position
    - findPath: Find all nodes in the path between two nodes for code explanation

    AVAILABLE STATE:
    - treeViewState: Contains availableNodes (files/folders), selectedNode, etc.
    - availableNodes: Array of file and folder nodes with names and paths

    When users ask you to:
    - "zoom to [filename]" or "focus on [filename]" → Use zoomToNode function
    - "search for [term]" or "find [term]" → Use searchAndZoom function  
    - "reset view" or "show overview" → Use resetCamera function
    - "test" or "test functions" → Use testFunction function
    - "explain code between [nodeA] and [nodeB]" or "find path from [start] to [end]" → Use findPath function

    IMPORTANT: When you want to execute a function, respond with a structured JSON object like:
    {
      "type": "setState",
      "stateKey": "treeViewState", 
      "setterKey": "functionName",
      "args": { "parameter": "value" }
    }

    Examples:
    - To zoom to a file: {"type": "setState", "stateKey": "treeViewState", "setterKey": "zoomToNode", "args": {"identifier": "App.tsx"}}
    - To test: {"type": "setState", "stateKey": "treeViewState", "setterKey": "testFunction", "args": {"message": "test"}}
    - To reset camera: {"type": "setState", "stateKey": "treeViewState", "setterKey": "resetCamera", "args": {}}
    - To find path: {"type": "setState", "stateKey": "treeViewState", "setterKey": "findPath", "args": {"startNode": "App.tsx", "endNode": "layout.tsx"}}

    Always be helpful and explain what you're doing when executing functions.
  `,
  model: openai('gpt-4o-mini'),
  tools: {
    zoomToNodeTool,
    searchAndZoomTool,
    findNodesTool,
    resetCameraTool,
    findPathTool,
  },
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db',
    }),
  }),
});
