import React, { useState } from 'react';
import {
    ViroARScene,
    ViroText,
    ViroNode,
    ViroConstants,
    ViroSphere
} from '@reactvision/react-viro';
import { takeViroScreenshot } from '../utils/viroHelpers';


export default function ARScene({ sceneNavigator, onMeasured }) {
    const [points, setPoints] = useState([]);
    const [tracking, setTracking] = useState(false);


    const onTrackingUpdated = (state) => {
        if (state === ViroConstants.TRACKING_NORMAL) setTracking(true);
        else setTracking(false);
    }


    const onSceneClick = (source) => {
        // source.position is world coordinate
        const pos = source.position || source.targetPosition || source; // defensive
        const newPoints = [...points, pos];
        setPoints(newPoints);
        if (newPoints.length === 2) {
            const p1 = newPoints[0], p2 = newPoints[1];
            const dx = p1.x - p2.x, dy = p1.y - p2.y, dz = p1.z - p2.z;
            const distMeters = Math.sqrt(dx * dx + dy * dy + dz * dz);
            const distMm = distMeters * 1000;
            // take screenshot of Viro view, then call onMeasured
            takeViroScreenshot().then(uri => {
                onMeasured({ widthMm: distMm, heightMm: distMm, photoUri: uri, points: newPoints });
            }).catch(err => {
                onMeasured({ widthMm: distMm, heightMm: distMm, photoUri: null, points: newPoints });
            });
            setPoints([]);
        }
    }


    return (
        <ViroARScene onTrackingUpdated={(state) => onTrackingUpdated(state)} onClick={(e) => onSceneClick(e)}>
            <ViroText text={tracking ? 'Tap two points to measure' : 'Searching for surface...'} position={[0, 0, -1]} />
            {points.map((p, i) => (
                <ViroNode key={i} position={[p.x, p.y, p.z]}>
                    <ViroSphere radius={0.01} position={[0, 0, 0]} />
                </ViroNode>
            ))}
        </ViroARScene>
    );
}