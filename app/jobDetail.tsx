import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';
import { saveJob, getJobTotals } from '@/utils/jobUtils';


export default function JobDetailScreen({ route, navigation }) {
    const [job, setJob] = useState(route.params.job || { companyName: '', windows: [] });
    useEffect(() => { navigation.setOptions({ title: job.companyName || 'Job' }); }, [job]);


    const addWindow = () => {
        const newWin = { panes: [] };
        setJob(prev => { const n = { ...prev, windows: [...(prev.windows || []), newWin] }; saveJob(n); return n; });
    };


    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Button title="Add Window (AR)" onPress={() => navigation.navigate('ARMeasure', {
                job, onSave: (updatedWindow) => {
                    // called when ARMeasure finishes and provides new window
                    setJob(prev => { const windows = [...(prev.windows || []), updatedWindow]; const n = { ...prev, windows }; saveJob(n); return n; });
                }
            })} />


            <Text style={{ marginTop: 12, fontWeight: '700' }}>Windows</Text>
            <FlatList
                data={job.windows}
                keyExtractor={(item, idx) => String(idx)}
                renderItem={({ item, index }) => (
                    <TouchableOpacity style={{ padding: 12, borderBottomWidth: 1 }} onPress={() => {/* open window editor */ }}>
                        <Text>Window {index + 1} • {(item.panes || []).length} panes</Text>
                    </TouchableOpacity>
                )}
            />


            <View style={{ marginTop: 12 }}>
                <Text style={{ fontWeight: '700' }}>Totals</Text>
                <Text>{JSON.stringify(getJobTotals(job), null, 2)}</Text>
            </View>
        </View>
    );
}