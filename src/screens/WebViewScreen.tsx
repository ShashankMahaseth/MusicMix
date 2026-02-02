import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ChevronDown, X } from 'lucide-react-native';

const WebViewScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    // @ts-ignore
    const { url, title } = route.params || {};
    const [loading, setLoading] = useState(true);

    if (!url) return null;

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
                    <X size={26} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>
                    {title || 'MusicMix Browser'}
                </Text>
                <View style={{ width: 26 }} />
            </View>

            <WebView
                source={{ uri: url }}
                style={styles.webview}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
                javaScriptEnabled={true}
                domStorageEnabled={true}
            />

            {loading && (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" color="#1DB954" />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        height: 60,
        backgroundColor: '#191414',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
        paddingTop: 0,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        flex: 1,
        textAlign: 'center',
    },
    closeButton: {
        padding: 5,
    },
    webview: {
        flex: 1,
        backgroundColor: '#000',
    },
    loader: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(18,18,18,0.8)',
        zIndex: 10,
    }
});

export default WebViewScreen;
