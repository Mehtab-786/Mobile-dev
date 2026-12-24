import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import Notes from "../screens/notes";
import ViewNotes from "../screens/viewnotes";

export type Note = {
  id: string;
  title: string;
  preview: string;
  date: string;
};

export default function Index() {
  const [isView1, setIsView1] = useState(true);
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Grocery List",
      preview: "Milk, eggs, bread, apples, and coffee beans.",
      date: "2026-12-20",
    },
    {
      id: "2",
      title: "React Native Ideas",
      preview: "Build a notes app, habit tracker, and expense splitter.",
      date: "2026-12-21",
    },
    {
      id: "3",
      title: "Workout Plan",
      preview: "Push-ups, squats, pull-ups, and 20 min cardio.",
      date: "2026-12-22",
    },
    {
      id: "4",
      title: "Books to Read",
      preview: "Atomic Habits, Clean Code, and Deep Work.",
      date: "2026-12-23",
    },
    {
      id: "5",
      title: "Weekend Trip",
      preview: "Pack charger, clothes, snacks, and headphones.",
      date: "2026-12-24",
    },
  ]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);


  return (
    <View style={styles.container}>
      <Ionicons
        name="sunny-outline"
        size={24}
        color="#000000"
        style={styles.themeIcon}
      />
      {isView1 ? <Notes notes={notes}
        setSelectedNoteId={setSelectedNoteId}
        setIsView1={setIsView1}
      /> : <ViewNotes
        notes={notes}
        setSelectedNoteId={setSelectedNoteId}
        selectedNoteId={selectedNoteId}
        setNotes={setNotes}
        setIsView1={setIsView1}
      />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    paddingTop: 56,
  },
  themeIcon: {
    position: "absolute",
    top: 25,
    right: 25,
    zIndex: 10,
  },
});

