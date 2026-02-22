import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  SafeAreaView,
  TouchableOpacity
} from "react-native";

export default function VersusScreen({ route, navigation }) {
  const { homeTeam, awayTeam } = route.params;

  // Estado de puntos del equipo
  const [homePoints, setHomePoints] = useState(0);
  const [awayPoints, setAwayPoints] = useState(0);

  // Estado de puntos individuales por jugador
  const [homePlayersPoints, setHomePlayersPoints] = useState(
    homeTeam.quinteto.reduce((acc, jugador) => ({ ...acc, [jugador]: 0 }), {})
  );
  const [awayPlayersPoints, setAwayPlayersPoints] = useState(
    awayTeam.quinteto.reduce((acc, jugador) => ({ ...acc, [jugador]: 0 }), {})
  );

  const sumarPuntos = (equipo, jugador, puntos) => {
    if (equipo === "home") {
      setHomePoints(homePoints + puntos);
      setHomePlayersPoints({
        ...homePlayersPoints,
        [jugador]: homePlayersPoints[jugador] + puntos
      });
    } else {
      setAwayPoints(awayPoints + puntos);
      setAwayPlayersPoints({
        ...awayPlayersPoints,
        [jugador]: awayPlayersPoints[jugador] + puntos
      });
    }
  };

  const renderJugador = (tipo) => ({ item }) => (
    <View style={styles.playerRow}>
      <Text style={styles.player}>• {item}</Text>
      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={styles.pointButton}
          onPress={() => sumarPuntos(tipo, item, 2)}
        >
          <Text style={styles.pointText}>+2</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.pointButton}
          onPress={() => sumarPuntos(tipo, item, 3)}
        >
          <Text style={styles.pointText}>+3</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEquipo = (equipo, tipo) => (
    <View style={styles.teamBox}>
      <Image source={{ uri: equipo.logo }} style={styles.logo} />
      <Text style={styles.teamName}>{equipo.nombre}</Text>

      <FlatList
        data={equipo.quinteto}
        keyExtractor={(item) => item}
        renderItem={renderJugador(tipo)}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* MARCADOR */}
      <View style={styles.scoreBoard}>
        <Text style={styles.score}>{homePoints}</Text>
        <Text style={styles.score}>-</Text>
        <Text style={styles.score}>{awayPoints}</Text>
      </View>

      {/* EQUIPOS */}
      <View style={styles.row}>
        {renderEquipo(homeTeam, "home")}
        {renderEquipo(awayTeam, "away")}
      </View>

      {/* FIN DEL JUEGO */}
      <TouchableOpacity
        style={styles.finishButton}
        onPress={() =>
          navigation.navigate("Winner", {
            homeTeam,
            awayTeam,
            homePoints,
            awayPoints,
            homePlayersPoints,
            awayPlayersPoints
          })
        }
      >
        <Text style={styles.finishText}>FIN DEL JUEGO</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b0d66",
    justifyContent: "center"
  },
  scoreBoard: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20
  },
  score: {
    color: "#FFD700",
    fontSize: 60,
    fontWeight: "bold",
    marginHorizontal: 10,
    textShadowColor: "#ff0000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around"
  },
  teamBox: {
    width: "45%",
    backgroundColor: "#2b0d88",
    padding: 10,
    borderWidth: 2,
    borderColor: "#FFD700",
    borderRadius: 10
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 10
  },
  teamName: {
    color: "#FFD700",
    fontSize: 25,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "bold"
  },
  playerRow: {
    marginBottom: 8
  },
  player: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold"
  },
  buttonsRow: {
    flexDirection: "row",
    marginLeft: 10
  },
  pointButton: {
    backgroundColor: "#00FFFF",
    paddingHorizontal: 8,
    marginRight: 5,
    borderRadius: 5
  },
  pointText: {
    fontWeight: "bold",
    color: "#000"
  },
  finishButton: {
    marginTop: 20,
    alignSelf: "center",
    backgroundColor: "#FF4500",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10
  },
  finishText: {
    fontWeight: "bold",
    color: "#fff",
    fontSize: 16
  }
});
