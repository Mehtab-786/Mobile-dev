import { FlatList, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native'
import { Note } from '../app/index'
import { useEffect, useState } from 'react';

type NoteProps = {
  notes: Note[];
  setSelectedNoteId: (id: string | null) => void;
  setIsView1: (value: boolean) => void;
  isDark: boolean;
};

const Notes = ({ notes, setSelectedNoteId, setIsView1, isDark }: NoteProps) => {

  const [search, setSearch] = useState('');
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const filteredList = notes.filter(note => note.title.toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <>

      <View style={styles.topRow}>
        <TextInput
          style={[styles.searchInput, isDark && styles.searchInputDark]}
          placeholder='Search your note..'
          placeholderTextColor={isDark ? "#94A3B8" : "#6B7280"}
          value={search}
          onChangeText={setSearch}
        />
        <Pressable
          style={[styles.addBtn, isDark && styles.addBtnDark]}
          onPress={() => {
            setSelectedNoteId(null)
            setIsView1(false)
          }}
        >
          <Text style={[styles.addBtnText, isDark && styles.textDark]}>Add Note</Text>
        </Pressable>
      </View>


      <FlatList
        data={filteredList}
        key={isTablet ? 'tablet' : 'phone'}
        numColumns={isTablet ? 2 : 1}
        columnWrapperStyle={isTablet ? styles.columnWrapper : undefined}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.card,
              isDark && styles.cardDark,
              isTablet && styles.cardTablet,
            ]}
            onPress={() => {
              setSelectedNoteId(item.id);
              setIsView1(false);
            }}
          >
            <View style={styles.cardHeader}>
              <Text style={[styles.title, isDark && styles.textDark]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.date, isDark && styles.dateDark]}>{item.date}</Text>
            </View>
            <Text style={[styles.preview, isDark && styles.previewDark]} numberOfLines={2}>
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
  columnWrapper: {
    gap: 12,
  },
  cardTablet: {
    flex: 1,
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
  searchInputDark: {
    backgroundColor: "#1E293B",
    borderColor: "#FB923C",
    color: "#F8FAFC",
  },
  addBtnDark: {
    backgroundColor: "#1E293B",
    borderColor: "#475569",
  },
  cardDark: {
    backgroundColor: "#1E293B",
    borderColor: "#34D399",
  },
  textDark: {
    color: "#F8FAFC",
  },
  dateDark: {
    color: "#94A3B8",
  },
  previewDark: {
    color: "#CBD5E1",
  },
});