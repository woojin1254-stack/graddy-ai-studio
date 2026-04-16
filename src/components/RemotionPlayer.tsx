import React from 'react';
import { Player } from '@remotion/player';
import { MyComposition } from './Composition';

interface RemotionPlayerProps {
  script: any[];
}

export const RemotionPlayer: React.FC<RemotionPlayerProps> = ({ script }) => {
  return (
    <div className="w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
      <Player
        component={MyComposition}
        durationInFrames={script.reduce((acc, scene) => acc + scene.durationInFrames, 0) || 30}
        compositionWidth={1080}
        compositionHeight={1920}
        fps={30}
        style={{
          width: '100%',
        }}
        inputProps={{ script }}
        controls
      />
    </div>
  );
};
