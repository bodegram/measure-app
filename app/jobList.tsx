import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button } from 'react-native';
import { loadJobs } from '@/utils/localStorage';


export default function JobListScreen({ navigation }) {
    const [jobs, setJobs] = useState([]);
    useEffect(() => { (async () => { const j = await loadJobs(); setJobs(j || []); })(); }, []);
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Button title="New Job" onPress={() => navigation.navigate('JobDetail', { job: null })} />
            <FlatList
                data={jobs}
                keyExtractor={(item) => item._id || item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate('JobDetail', { job: item })} style={{ padding: 12, borderBottomWidth: 1 }}>
                        <Text style={{ fontWeight: '600' }}>{item.companyName || 'Untitled job'}</Text>
                        <Text>{item.contactName || ''} • {item.windows ? item.windows.length : 0} windows</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}