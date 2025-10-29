import AsyncStorage from '@react-native-async-storage/async-storage';
const JOBS_KEY = '@jobs_v1';
export async function loadJobs() { try { const s = await AsyncStorage.getItem(JOBS_KEY); return s ? JSON.parse(s) : []; } catch (e) { return []; } }
export async function saveJobs(jobs) { try { await AsyncStorage.setItem(JOBS_KEY, JSON.stringify(jobs)); return true; } catch (e) { return false; } }