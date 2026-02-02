import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import GradientLayout from '../components/GradientLayout';
import { fetchSearchData } from '../services/api';
import { Search, MoreHorizontal } from 'lucide-react-native';

const HomeScreen = () => {
    const navigation = useNavigation();
    const [query, setQuery] = useState('');
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Initial load
        loadTracks('Top Global');
    }, []);

    const loadTracks = async (searchTerm?: string) => {
        setLoading(true);
        try {
            const q = searchTerm || query;
            const response = await fetchSearchData(q);
            if (response?.tracks?.items) {
                setTracks(response.tracks.items);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: any }) => {
        // Source: Spotify Track Object
        const albumArt = item.album.images[0]?.url || 'https://via.placeholder.com/60';
        return (
            <TouchableOpacity
                style={styles.row}
                // @ts-ignore
                onPress={() => navigation.navigate('Player', { track: item })}
            >
                <Image source={{ uri: albumArt }} style={styles.albumArt} />
                <View style={styles.info}>
                    <Text style={[styles.title, item.explicit && styles.explicitTitle]} numberOfLines={1}>
                        {item.name}
                    </Text>
                    <View style={styles.subInfo}>
                        {item.explicit && <View style={styles.explicitBadge}><Text style={styles.explicitText}>E</Text></View>}
                        <Text style={styles.artist} numberOfLines={1}>{item.artists.map((a: any) => a.name).join(', ')}</Text>
                    </View>
                </View>
                <MoreHorizontal size={20} color="#b3b3b3" />
            </TouchableOpacity>
        );
    };

    return (
        <GradientLayout>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Good evening</Text>
            </View>

            <View style={styles.stickySearch}>
                <Search size={20} color="#121212" />
                <TextInput
                    style={styles.input}
                    placeholder="What do you want to listen to?"
                    placeholderTextColor="#555"
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={() => loadTracks()}
                />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#1DB954" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={tracks}
                    keyExtractor={(item: any) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                />
            )}
        </GradientLayout>
    );
};

const styles = StyleSheet.create({
    header: {
        padding: 20,
        paddingTop: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    stickySearch: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 5,
        paddingHorizontal: 15,
        height: 45,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        color: '#000',
        fontSize: 16,
        fontWeight: '500',
    },
    list: {
        paddingHorizontal: 20,
        paddingBottom: 50,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    albumArt: {
        width: 50,
        height: 50,
        borderRadius: 0, // Spotify uses square edges usually, or very slight radius
    },
    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    explicitTitle: {
        color: '#1DB954', // Just a stylistic choice to highlight
    },
    subInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    explicitBadge: {
        backgroundColor: 'rgba(255,255,255,0.6)',
        paddingHorizontal: 4,
        borderRadius: 2,
        marginRight: 4,
        alignItems: 'center',
        justifyContent: 'center',
        height: 12,
        width: 12,
    },
    explicitText: {
        fontSize: 9,
        color: '#000',
        fontWeight: 'bold',
    },
    artist: {
        fontSize: 14,
        color: '#b3b3b3',
    },
});

export default HomeScreen;
