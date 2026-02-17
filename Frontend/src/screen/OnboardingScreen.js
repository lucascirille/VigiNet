import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { THEME } from '../theme/theme'; // Assuming theme exists based on AuthStack.js

const OnboardingScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    {/* Find a better icon or use a vector icon if available, for now using a placeholder text or if vector icons are available */}
                    <Text style={{ fontSize: 80 }}>📱</Text>
                </View>

                <Text style={styles.title}>Registro Vecinal</Text>
                <Text style={styles.description}>
                    Usa el código QR para la creación de su cuenta Vecinal
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('QRScanner')}
                >
                    <Text style={styles.buttonText}>Continuar</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff', // Or THEME.colors.background
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: '80%',
        alignItems: 'center',
    },
    iconContainer: {
        marginBottom: 40,
        // Add styling for icon container
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#000',
    },
    description: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 50,
        color: '#666',
        lineHeight: 26,
    },
    button: {
        backgroundColor: '#000', // Or THEME.colors.primary
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});

export default OnboardingScreen;
