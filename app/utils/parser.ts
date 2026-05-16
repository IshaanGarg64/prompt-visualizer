import { ParsedPrompt, Topology, Params, VizType, Interactivity } from '../types/schema';

export function parsePrompt(prompt: string): ParsedPrompt {
  const lowerPrompt = prompt.toLowerCase();

  // Extract concept
  let concept = 'general_network';
  if (lowerPrompt.includes('tcp')) concept = 'tcp_handshake';
  else if (lowerPrompt.includes('ospf')) concept = 'ospf_convergence';
  else if (lowerPrompt.includes('bgp')) concept = 'bgp_routing';
  else if (lowerPrompt.includes('dns')) concept = 'dns_resolution';
  else if (lowerPrompt.includes('stp')) concept = 'stp_loop_prevention';
  else if (lowerPrompt.includes('load balancer')) concept = 'load_balancing';
  else if (lowerPrompt.includes('congestion')) concept = 'tcp_congestion';
  else if (lowerPrompt.includes('ddos') || lowerPrompt.includes('syn flood')) concept = 'ddos_attack';
  else if (lowerPrompt.includes('ipv6')) concept = 'ipv6_neighbor_discovery';
  else if (lowerPrompt.includes('wireless') || lowerPrompt.includes('csma')) concept = 'wireless_csma';

  // Simple topology: assume 2-5 nodes based on prompt
  const nodeCount = lowerPrompt.includes('5-router') ? 5 : lowerPrompt.includes('mesh') ? 4 : 3;
  const topology: Topology = {
    nodes: Array.from({ length: nodeCount }, (_, i) => ({
      id: `node${i}`,
      label: `Node ${i}`,
      type: i === 0 ? 'host' : 'router',
      position: { x: i * 100, y: 0 }
    })),
    links: Array.from({ length: nodeCount - 1 }, (_, i) => ({
      id: `link${i}`,
      source: `node${i}`,
      target: `node${i+1}`
    }))
  };

  // Params: extract numbers
  const params: Params = {};
  const numbers = prompt.match(/\d+/g);
  if (numbers) {
    params['count'] = parseInt(numbers[0]);
  }

  // Viz type
  const viz_type: VizType = lowerPrompt.includes('3d') || lowerPrompt.includes('animate') ? '3d_network' : '2d_flow';

  // Interactivity
  const interactivity: Interactivity[] = ['param_sliders', 'pause_step'];
  if (viz_type === '3d_network') interactivity.push('camera_controls');

  return {
    concept,
    topology,
    params,
    viz_type,
    interactivity
  };
}