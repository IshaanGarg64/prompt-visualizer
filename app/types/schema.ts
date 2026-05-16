export interface Node {
  id: string;
  label: string;
  type: string; // e.g., 'router', 'host'
  position?: { x: number; y: number; z?: number };
  properties?: Record<string, any>;
}

export interface Link {
  id: string;
  source: string;
  target: string;
  properties?: Record<string, any>;
}

export interface Topology {
  nodes: Node[];
  links: Link[];
}

export interface Params {
  [key: string]: any;
}

export type VizType = '2d_flow' | '3d_network' | 'sequence_diagram' | 'packet_flow';

export type Interactivity = 'pause_step' | 'param_sliders' | 'node_selection' | 'camera_controls';

export interface ParsedPrompt {
  concept: string;
  topology: Topology;
  params: Params;
  viz_type: VizType;
  interactivity: Interactivity[];
}