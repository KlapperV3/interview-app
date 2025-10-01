import React from 'react';
import {View, Text, StyleSheet, SectionList} from 'react-native';

interface UserListProps {
  users: User[];
}

export default function UserList({users}: UserListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users</Text>
      <View>
        <SectionList
          scrollEnabled={false}
          sections={[{title: 'Users', data: users}]}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.username.charAt(0) + item.username.charAt(1)}
                </Text>
              </View>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
          )}
          ItemSeparatorComponent={() => (
            <View style={styles.itemSeparator} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  title: {
    fontSize: 50,
    fontWeight: '900',
    textTransform: 'capitalize',
    color: '#7b3591',
    letterSpacing: 8,
    paddingBottom: 10,
    borderBottomColor: '#7b3591',
    borderBottomWidth: 5,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  avatar: {
    backgroundColor: '#7b3591',
    width: 50,
    height: 50,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textTransform: 'uppercase',
  },
  email: {
    fontSize: 14,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    textTransform: 'capitalize',
  },
  itemSeparator: {
    height: 5, 
    backgroundColor: '#7b3591'
  }
});
