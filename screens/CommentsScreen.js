import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CommentsScreen({ route, navigation }) {
  // Lấy dữ liệu comment từ params truyền sang (mặc định là mảng rỗng nếu không có)
  const { data = [], count = 0 } = route.params || {};

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backdrop} onPress={() => navigation.goBack()} />
      <View style={styles.commentSection}>
        <View style={styles.header}>
          <Text style={styles.headerText}>{count} comments</Text>
          <Ionicons name="close" size={24} color="black" onPress={() => navigation.goBack()} />
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.commentRow}>
              <Image source={{ uri: `https://i.pravatar.cc/100?u=${item.user}` }} style={styles.avatar} />
              <View style={styles.commentContent}>
                <Text style={styles.username}>{item.user}</Text>
                <Text style={styles.commentText}>{item.text} <Text style={styles.time}>{item.time}</Text></Text>
              </View>
              <View style={styles.likeSection}>
                <Ionicons name="heart-outline" size={20} color="gray" />
                <Text style={styles.likeText}>{item.likes}</Text>
              </View>
            </View>
          )}
        />
        
        <View style={styles.inputSection}>
          <TextInput placeholder="Add comment..." style={styles.input} />
          <Ionicons name="at" size={24} color="gray" style={{marginHorizontal: 10}} />
          <Ionicons name="happy-outline" size={24} color="gray" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  backdrop: { flex: 1 },
  commentSection: { height: '70%', backgroundColor: '#fff', borderTopLeftRadius: 15, borderTopRightRadius: 15 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 0.5, borderColor: '#ccc' },
  headerText: { fontWeight: 'bold', fontSize: 14, flex: 1, textAlign: 'center' },
  commentRow: { flexDirection: 'row', padding: 15 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  commentContent: { flex: 1 },
  username: { color: 'gray', fontSize: 12, marginBottom: 2 },
  commentText: { fontSize: 14 },
  time: { color: 'gray', fontSize: 12 },
  likeSection: { alignItems: 'center', marginLeft: 10 },
  likeText: { color: 'gray', fontSize: 12, marginTop: 2 },
  inputSection: { flexDirection: 'row', padding: 15, borderTopWidth: 0.5, borderColor: '#ccc', alignItems: 'center', paddingBottom: 30 },
  input: { flex: 1, backgroundColor: '#f0f0f0', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10 }
});