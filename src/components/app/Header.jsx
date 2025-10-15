import { StyleSheet, Text, View, TouchableNativeFeedback, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import {
  FontAwesome,
  Fontisto,
  EvilIcons,
  AntDesign,
  Feather,
  Ionicons,
  Entypo,
  MaterialIcons,
} from "@expo/vector-icons";
import { Image } from "react-native";
import { Couleurs } from "../../styles/Couleurs";
import { useDispatch, useSelector } from "react-redux";
import { userSelector } from "../../store/selectors/UtilisateurSelector";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { unsetUtilisateurAction } from "../../store/actions/utilisateurAction";
import fetchApi from "../../helpers/fetchApi";
import { Portal } from "@meitner/react-native-portalize";
import { DrawerActions, useNavigation } from "@react-navigation/native";

export default function Header() {
  const user = useSelector(userSelector);
  const dispatch = useDispatch();

  const onLogOut = async () => {
    await AsyncStorage.removeItem("user");
    dispatch(unsetUtilisateurAction());
  };

  const navigation = useNavigation()

  const [showmodal, setShowmodal] = useState(false);

  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.headerBtn} onPress={() => {
        navigation.dispatch(DrawerActions.toggleDrawer)
      }}>
        <FontAwesome
          onPress={() => setShowmodal(!showmodal)}
          style={{  }}
          name="bars"
          size={24}
          color={Couleurs.secondary}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.headerBtn}>

        {/* <MaterialIcons name="circle-notifications" size={24} color="#fff" /> */}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: 'space-between',
    // backgroundColor: 'orange',
    paddingHorizontal:10,
    height:50,
  
    
  },
  headerBtn: {
    padding: 10,
    color: Couleurs.orange
  }
});
