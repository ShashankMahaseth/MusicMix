import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import GradientLayout from '../components/GradientLayout';
import { ChevronDown, Play, SkipBack, SkipForward, Heart, MoreHorizontal, ExternalLink } from 'lucide-react-native';

const PlayerScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    // @ts-ignore
    const { track } = route.params || {};

    if (!track) return null;

    const albumArt = track.album.images[0]?.url;
    const artistNames = track.artists.map((a: any) => a.name).join(', ');

    const handlePlay = async () => {
        // Prioritize external URL for webview
        const spotifyUrl = track.external_urls?.spotify; // e.g. https://open.spotify...

        if (spotifyUrl) {
            // @ts-ignore
            navigation.navigate('WebView', { url: spotifyUrl, title: track.name });
        } else {
            Alert.alert("Cannot Play", "No web URL available for this track.");
        }
    };

    return (
        <GradientLayout>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ChevronDown size={28} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle} numberOfLines={1}>{track.album.name}</Text>
                    <MoreHorizontal size={24} color="#fff" />
                </View>

                {/* Artwork */}
                <View style={styles.artworkContainer}>
                    <Image source={{ uri: albumArt }} style={styles.artwork} />
                </View>

                {/* Track Info */}
                <View style={styles.trackMeta}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.title} numberOfLines={1}>{track.name}</Text>
                        <Text style={styles.artist} numberOfLines={1}>{artistNames}</Text>
                    </View>
                    <Heart size={24} color="#1DB954" />
                </View>

                {/* Listen on Spotify CTA */}
                <View style={styles.spotifyCta}>
                    <Text style={styles.ctaText}>Listen on Spotify App</Text>
                </View>

                {/* Progress Bar (Visual Only) */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBarBackground}>
                        <View style={styles.progressBarFill} />
                    </View>
                    <View style={styles.timeContainer}>
                        <Text style={styles.timeText}>0:12</Text>
                        <Text style={styles.timeText}>3:45</Text>
                    </View>
                </View>

                {/* Controls */}
                <View style={styles.controls}>
                    <TouchableOpacity>
                        <SkipBack size={35} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
                        {/* Visual Play Button that actually triggers the Link */}
                        <Play size={32} color="#000" fill="#000" style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <SkipForward size={35} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>
        </GradientLayout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'space-between',
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 10,
    },
    artworkContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 20,
    },
    artwork: {
        width: 320,
        height: 320,
        borderRadius: 8, // Minimal radius for Spotify look
    },
    trackMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 30,
        marginBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    artist: {
        fontSize: 16,
        color: '#b3b3b3',
    },
    progressContainer: {
        width: '100%',
        marginVertical: 20,
    },
    progressBarBackground: {
        width: '100%',
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 2,
    },
    progressBarFill: {
        width: '10%',
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: 2,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
    },
    timeText: {
        color: '#b3b3b3',
        fontSize: 12,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    playButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#1DB954', // Green for action
        justifyContent: 'center',
        alignItems: 'center',
    },
    spotifyCta: {
        alignItems: 'center',
        marginVertical: 20,
    },
    ctaText: {
        color: '#1DB954',
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});

export default PlayerScreen;
