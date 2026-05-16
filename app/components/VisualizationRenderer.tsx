'use client';

import React from 'react';
import { ParsedPrompt } from '../types/schema';
import ReactFlowVisualization from './ReactFlowVisualization';
import ThreeDNetworkVisualization from './ThreeDNetworkVisualization';

interface VisualizationRendererProps {
  parsedPrompt: ParsedPrompt;
}

export default function VisualizationRenderer({ parsedPrompt }: VisualizationRendererProps) {
  const { viz_type, topology, concept } = parsedPrompt;

  if (viz_type === '3d_network') {
    return <ThreeDNetworkVisualization topology={topology} concept={concept} />;
  } else if (viz_type === '2d_flow') {
    return <ReactFlowVisualization topology={topology} concept={concept} />;
  }

  return (
    <div className="flex items-center justify-center h-64 text-gray-500">
      <div className="text-center">
        <svg className="w-12 h-12 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <p>Visualization type "{viz_type}" not yet implemented</p>
      </div>
    </div>
  );
}

