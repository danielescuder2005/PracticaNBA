import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView
} from "react-native";
import equipos from "./data/equipos.json";


export default function HomeScreen({ navigation }) {
  const [homeIndex, setHomeIndex] = useState(0);
  const [awayIndex, setAwayIndex] = useState(1);

  const homeTeam = equipos[homeIndex];
  const awayTeam = equipos[awayIndex];

  const cambiarEquipo = (index, setIndex) => {
    setIndex((index + 1) % equipos.length);
  };

  const renderJugador = ({ item }) => (
    <Text style={styles.player}>• {item}</Text>
  );

  const renderEquipo = (equipo, index, setIndex) => (
    <View style={styles.teamBox}>
      <Image source={{ uri: equipo.logo }} style={styles.logo} />
      <Text style={styles.teamName}>{equipo.nombre}</Text>

      <FlatList
        data={equipo.quinteto}
        keyExtractor={(item) => item}
        renderItem={renderJugador}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => cambiarEquipo(index, setIndex)}
      >
        <Text style={styles.buttonText}>Cambiar equipo</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        {renderEquipo(homeTeam, homeIndex, setHomeIndex)}
        {renderEquipo(awayTeam, awayIndex, setAwayIndex)}
      </View>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() =>
          navigation.navigate("Versus", {
            homeTeam,
            awayTeam
          })
        }
      >
        <Text style={styles.startText}>COMENZAR PARTIDO</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d14dd",
    justifyContent: "center"
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around"
  },
  teamBox: {
    width: "45%",
    padding: 10,
    borderWidth: 2,
    borderColor: "white"
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 10
  },
  teamName: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10
  },
  player: {
    color: "white",
    fontSize: 14
  },
  button: {
    marginTop: 10,
    backgroundColor: "#444",
    padding: 8
  },
  buttonText: {
    color: "white",
    textAlign: "center"
  },
  startButton: {
    marginTop: 30,
    alignSelf: "center",
    backgroundColor: "#FBBF24",
    paddingHorizontal: 30,
    paddingVertical: 12
  },
  startText: {
    fontWeight: "bold"
  }
});
