import { captureRef } from 'react-native-view-shot';
import { Platform } from 'react-native';


export async function takeViroScreenshot() {
    // Note: Viro provides takeScreenshot on ViroARSceneNavigator; depending on your install
    // you may call sceneNavigator.takeScreenshot(filename, true). This helper uses view-shot
    // as a fallback by capturing the whole app view. Adapt when you have a Viro view ref.
    try {
        // placeholder: capture root view
        const uri = await captureRef('root', { format: 'png', result: 'tmpfile' });
        return uri;
    } catch (err) {
        console.warn('screenshot failed', err);
        throw err;
    }
}