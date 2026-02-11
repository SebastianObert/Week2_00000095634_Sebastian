import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Profil Saya & Teman Dekat</Text>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/teman1.jpeg")}
          style={styles.image}
        />
        <Text style={styles.name}>Sebastian Obert</Text>
        <Text>NIM: 00000095634</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300?img=1" }}
          style={styles.image}
        />
        <Text style={styles.name}>Manuel Manatap</Text>
        <Text>NIM: 00000094183</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300?img=12" }}
          style={styles.image}
        />
        <Text style={styles.name}>Jansen Caesar</Text>
        <Text>NIM: 00000095628</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300?img=18" }}
          style={styles.image}
        />
        <Text style={styles.name}>Josh Marino</Text>
        <Text>NIM: 00000095987</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300?img=15" }}
          style={styles.image}
        />
        <Text style={styles.name}>Varrent Lionel</Text>
        <Text>NIM: 00000099747I</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
