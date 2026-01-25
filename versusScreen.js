import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  SafeAreaView
} from "react-native";

export default function VersusScreen({ route }) {
  const { homeTeam, awayTeam } = route.params;

  const renderJugador = ({ item }) => (
    <Text style={styles.player}>• {item}</Text>
  );

  const renderEquipo = (equipo) => (
    <View style={styles.teamBox}>
      <Image source={{ uri: equipo.logo }} style={styles.logo} />
      <Text style={styles.teamName}>{equipo.nombre}</Text>
      <FlatList
        data={equipo.quinteto}
        keyExtractor={(item) => item}
        renderItem={renderJugador}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        {renderEquipo(homeTeam)}

        <Text style={styles.vs}>VS</Text>

        {renderEquipo(awayTeam)}
      </View>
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
    alignItems: "center",
    justifyContent: "space-around"
  },
  teamBox: {
    width: "40%",
    padding: 10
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
  vs: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold"
  }
});
