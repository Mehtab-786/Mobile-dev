import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { Dispatch, SetStateAction, useState } from 'react'
import { Note } from '../app/index'

type EditProps = {
  notes: Note[];
  setSelectedNoteId: (id: string | null) => void;
  setIsView1: (value: boolean) => void;
  selectedNoteId: string | null;
  setNotes: Dispatch<SetStateAction<Note[]>>;
  isDark: boolean;
};

const ViewNotes = ({ notes, setSelectedNoteId, selectedNoteId, setNotes, setIsView1, isDark }: EditProps) => {
  const existingNote = selectedNoteId
    ? notes.find((note) => note.id === selectedNoteId)
    : undefined;

  const [title, setTitle] = useState(existingNote?.title ?? '');
  const [preview, setPreview] = useState(existingNote?.preview ?? '');

  const handleSubmit = () => {
    const today = new Date().toISOString().split('T')[0];

    if (existingNote) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === existingNote.id
            ? { ...note, title, preview, date: today }
            : note
        )
      );
    } else {
      setNotes((prev) => [
        { id: Date.now().toString(), title, preview, date: today },
        ...prev,
      ]);
    }

    setSelectedNoteId(null);
    setIsView1(true);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, isDark && styles.textDark]}>
        {existingNote ? 'Edit Note' : 'Add Note'}
      </Text>

      <TextInput
        style={[styles.input, isDark && styles.inputDark]}
        placeholder="Add New Title"
        placeholderTextColor={isDark ? '#94A3B8' : '#6B7280'}
        value={title}
        onChangeText={setTitle}
        maxLength={255}
      />

      <TextInput
        style={[styles.input, styles.previewInput, isDark && styles.inputDark]}
        placeholder="Add New Preview"
        placeholderTextColor={isDark ? '#94A3B8' : '#6B7280'}
        value={preview}
        onChangeText={setPreview}
        multiline
        textAlignVertical="top"
      />

      <Pressable
        style={[styles.button, isDark && styles.buttonDark]}
        onPress={handleSubmit}
      >
        <Text style={[styles.buttonText, isDark && styles.buttonTextDark]}>
          {existingNote ? 'Edit Note' : 'Submit'}
        </Text>
      </Pressable>

      <Pressable
        style={[styles.backButton, isDark && styles.backButtonDark]}
        onPress={() => {
          setSelectedNoteId(null);
          setIsView1(true);
        }}
      >
        <Text style={[styles.backButtonText, isDark && styles.textDark]}>Back</Text>
      </Pressable>
    </View>
  )
}

export default ViewNotes

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#6FCF97',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  previewInput: {
    minHeight: 160,
  },
  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  backButton: {
    alignSelf: 'flex-start',
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  textDark: {
    color: '#F8FAFC',
  },
  inputDark: {
    backgroundColor: '#1E293B',
    borderColor: '#34D399',
    color: '#F8FAFC',
  },
  buttonDark: {
    backgroundColor: '#34D399',
  },
  buttonTextDark: {
    color: '#0F172A',
  },
  backButtonDark: {
    backgroundColor: '#1E293B',
    borderColor: '#475569',
  },
})