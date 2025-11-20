import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import AddToPlaylistButton from './AddToPlaylistButton.js';

export default function SongItem({ item, onPress, onDownload, onPlay }) {
    return (
        <TouchableOpacity style={styles.row} onPress={() => onPress(item)}>
            {item.artwork ? (
                <Image source={{ uri: item.artwork }} style={styles.art} />
            ) : (
                <View style={styles.artPlaceholder}>
                    <Feather name="music" size={28} color="#666" />
                </View>
            )}
            <View style={styles.meta}>
                <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
                <Text numberOfLines={1} style={styles.artist}>{item.artist || 'Unknown'}</Text>
            </View>

            <View style={styles.buttonStyles}>
                <TouchableOpacity onPress={() => onDownload(item)}>
                    <Feather name="download" size={20} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onPlay && onPlay(item)}>
                    <Feather name="play" size={20} color="#000" style={styles.icon} />
                </TouchableOpacity>
                <AddToPlaylistButton song={item} />
            </View>

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    row:
    {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#eee'
    },
    art: {
        width: 64,
        height: 64,
        borderRadius: 6,
        backgroundColor: '#ddd'
    },
    artPlaceholder: {
        width: 64,
        height: 64,
        borderRadius: 6,
        backgroundColor: '#eee',
        alignItems: 'center',
        justifyContent: 'center'
    },
    meta: {
        flex: 1,
        marginLeft: 12
    },
    title: {
        fontSize: 16,
        fontWeight: '600'
    },
    artist: {
        fontSize: 13,
        color: '#666',
        marginTop: 4
    },
    buttonStyles: {
        display:'flex',
        flexDirection:"row",
        gap: 15
    },
    playBtn: { backgroundColor: '#fff', marginLeft: 8 },
    icon: { marginRight: 6 }
});
