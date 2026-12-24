import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { Note } from '../app/index'
import { useEffect, useState } from 'react';

type NoteProps = {
  notes: Note[];
  setSelectedNoteId: (id: string | null) => void;
  setIsView1: (value: boolean) => void;
};

const Notes = ({ notes, setSelectedNoteId, setIsView1 }: NoteProps) => {

  const [search, setSearch] = useState('');

  const filteredList = notes.filter(note => note.title.toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <>

      <View style={styles.topRow}>
        <TextInput
          style={styles.searchInput}
          placeholder='Search your note..'
          placeholderTextColor="#6B7280"
          value={search}
          onChangeText={setSearch}
        />
        <Pressable style={styles.addBtn} onPress={() => {
          setSelectedNoteId(null)
          setIsView1(false)
        }}>
          <Text style={styles.addBtnText}>Add Note</Text>
        </Pressable>
      </View>


      <FlatList
        data={filteredList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => {
              setSelectedNoteId(item.id);
              setIsView1(false);
            }}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.title} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <Text style={styles.preview} numberOfLines={2}>
              {item.preview}
            </Text>
          </Pressable>
        )}
      />
    </>
  )
}

export default Notes

const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderWidth: 1.5,
    borderColor: "#F2994A",
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  addBtn: {
    height: 44,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: "#111827",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  addBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  listContent: {
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  card: {
    borderWidth: 1.5,
    borderColor: "#6FCF97",
    borderRadius: 12,
    padding: 14,
    gap: 6,
    backgroundColor: "#FFFFFF",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  date: {
    fontSize: 12,
    color: "#6B7280",
  },
  preview: {
    fontSize: 14,
    color: "#4B5563",
  },
});