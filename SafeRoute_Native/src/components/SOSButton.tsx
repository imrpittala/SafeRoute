import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Text, Vibration, Alert, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export const SOSButton = () => {
    const { isSOSActive, triggerSOS, cancelSOS } = useAppStore();
    const [countdown, setCountdown] = useState<number | null>(null);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (countdown !== null && countdown > 0) {
            timer = setTimeout(() => {
                setCountdown(countdown - 1);
                Vibration.vibrate(200); // Vibrate on each tick
            }, 1000);
        } else if (countdown === 0) {
            // Countdown finished
            Vibration.vibrate(1000); // Long vibrate
            Alert.alert(
                "SOS Triggered",
                "Emergency Contacts Notified.",
                [{ text: "OK", onPress: cancelSOS }]
            );
            setCountdown(null);
        }

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [countdown, cancelSOS]);

    const handlePress = () => {
        if (!isSOSActive && countdown === null) {
            triggerSOS();
            setCountdown(3);
            Vibration.vibrate(200);
        }
    };

    const handleCancel = () => {
        cancelSOS();
        setCountdown(null);
    };

    if (countdown !== null) {
        return (
            <View style={styles.countdownContainer}>
                <Text style={styles.countdownText}>SOS in {countdown}...</Text>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                    <Text style={styles.cancelText}>CANCEL</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <TouchableOpacity style={styles.sosButton} onPress={handlePress} activeOpacity={0.8}>
            <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    sosButton: {
        position: 'absolute',
        top: 60,
        right: 20,
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FF0000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.6,
        shadowRadius: 8,
        elevation: 8,
        zIndex: 100,
    },
    sosText: {
        color: '#FFF',
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: 1,
    },
    countdownContainer: {
        position: 'absolute',
        top: 60,
        right: 20,
        backgroundColor: 'rgba(255, 59, 48, 0.9)',
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
        zIndex: 100,
    },
    countdownText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    cancelButton: {
        backgroundColor: '#FFF',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 15,
    },
    cancelText: {
        color: '#FF3B30',
        fontWeight: 'bold',
    },
});
