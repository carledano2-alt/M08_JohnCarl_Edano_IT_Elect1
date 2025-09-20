import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

const ChatWithComments = () => {
  const [comments, setComments] = useState([
    { id: 1, user: 'John', text: 'Hello!' },
    { id: 2, user: 'Sarah', text: 'Hi, how are you?' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim() === '') return;
    const newComment = {
      id: comments.length + 1,
      user: 'You',
      text: input,
    };
    setComments([...comments, newComment]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chat & Comment Section</Text>

      {/* Comment List */}
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.comment,
              item.user === 'You' ? styles.myComment : styles.otherComment,
            ]}
          >
            <Text style={styles.user}>{item.user}:</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      {/* Chat Box */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.button} onPress={sendMessage}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatWithComments;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  comment: {
    flexDirection: 'row',
    marginVertical: 4,
    padding: 8,
    borderRadius: 8,
    maxWidth: '80%',
  },
  myComment: {
    alignSelf: 'flex-end',
    backgroundColor: '#d1e7dd',
  },
  otherComment: {
    alignSelf: 'flex-start',
    backgroundColor: '#e2e3e5',
  },
  user: {
    fontWeight: 'bold',
    marginRight: 5,
  },
  text: {
    flexShrink: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    paddingTop: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff',
  },
  button: {
    marginLeft: 8,
    backgroundColor: '#007bff',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});