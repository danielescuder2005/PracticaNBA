import React from "react";
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from "react-native";

export default function WinnerScreen({ route, navigation }) {
  const {
    homeTeam,
    awayTeam,
    homePoints,
    awayPoints,
    homePlayersPoints,
    awayPlayersPoints
  } = route.params;

  const empate = homePoints === awayPoints;
  const ganador = homePoints > awayPoints ? homeTeam : awayTeam;

  const todosJugadores = [
    ...Object.entries(homePlayersPoints).map(([name, pts]) => ({
      name,
      pts,
      team: homeTeam.nombre
    })),
    ...Object.entries(awayPlayersPoints).map(([name, pts]) => ({
      name,
      pts,
      team: awayTeam.nombre
    }))
  ];

  const top5 = todosJugadores
    .sort((a, b) => b.pts - a.pts)
    .slice(0, 5);

  const mvp = top5[0];

  const renderJugador = ({ item }) => (
    <Text style={styles.playerRow}>
      {item.name} ({item.team}) - {item.pts} pts
    </Text>
  );

  return (
    <View style={styles.container}>
      {empate ? (
        <>
          <Text style={styles.title}>EMPATE</Text>
          <View style={styles.row}>
            <Image source={{ uri: homeTeam.logo }} style={styles.logo} />
            <Image source={{ uri: awayTeam.logo }} style={styles.logo} />
          </View>
        </>
      ) : (
        <>
          <Text style={styles.title}>GANADOR</Text>
          <Image source={{ uri: ganador.logo }} style={styles.logo} />
          <Text style={styles.teamName}>{ganador.nombre}</Text>
          <Text style={styles.mvp}>MVP: {mvp.name} ({mvp.pts} pts)</Text>
        </>
      )}
      <Text style={styles.subtitle}>Top 5 Anotadores:</Text>
      <FlatList
        data={top5}
        keyExtractor={(item) => item.name}
        renderItem={renderJugador}
      />
      <TouchableOpacity
        style={styles.restartButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.restartText}>REINICIAR JUEGO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b0d66",
    alignItems: "center",
    padding: 20
  },
  title: {
    color: "#FFD700",
    fontSize: 36,
    fontWeight: "bold",
    textShadowColor: "#FF4500",
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,
    marginBottom: 15
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10
  },
  teamName: {
    color: "#FF69B4",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20
  },
  mvp: {
    color: "#00FFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15
  },
  subtitle: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },
  playerRow: {
    color: "#FF69B4",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5
  },
  row: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 20
  },
  restartButton: {
    marginTop: 25,
    backgroundColor: "#FF4500",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10
  },
  restartText: {
    fontWeight: "bold",
    color: "#fff",
    fontSize: 16
  }
});
