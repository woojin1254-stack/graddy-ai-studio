import React from 'react';
import { AbsoluteFill, Series, interpolate, useCurrentFrame } from 'remotion';

interface Scene {
  scene: string;
  text: string;
  durationInFrames: number;
}

export const MyComposition: React.FC<{ script: Scene[] }> = ({ script }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="bg-[#1A2E1F] text-[#F5F0E8] font-serif">
      <Series>
        {script.map((scene, index) => (
          <Series.Sequence key={index} durationInFrames={scene.durationInFrames}>
            <SceneContent scene={scene} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};

const SceneContent: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill className="flex items-center justify-center p-20 text-center">
      <div style={{ opacity }}>
        <h2 className="text-4xl mb-8 uppercase tracking-widest font-mono text-[#5FA882]">
          {scene.scene}
        </h2>
        <p className="text-6xl leading-tight">
          {scene.text}
        </p>
      </div>
    </AbsoluteFill>
  );
};
