import React from 'react';
import { StyleSheet, View, StatusBar, SafeAreaView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface GradientLayoutProps {
    children: React.ReactNode;
}

// Professional Spotify Dark Theme
// Top: Dark Grey/Black (Background) -> Bottom: Black
// We can add a subtle splash of color at the top if needed, but "Professional" usually means clean.
const GRADIENT_COLORS = ['#191414', '#121212', '#000000'];

const GradientLayout: React.FC<GradientLayoutProps> = ({ children }) => {
    return (
        <LinearGradient colors={GRADIENT_COLORS} style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <SafeAreaView style={styles.safeArea}>
                {children}
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
});

export default GradientLayout;
