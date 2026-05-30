import React from "react";
import {View, Text} from "react-native";
import { Styles } from "../style/Styles";

export default function Home() {
    return(
        <View style={Styles.Background}>
            <View style={Styles.Body}>
                <Text style={Styles.HomeTitle}>Página Home</Text>
                <Text>Bem-Vindo (ou Bem-Vinda)</Text>
                <Text>COMPONENTE</Text>
                <Text style={Styles.HomeTabTitle}>Tab Navigation</Text>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                <Text>Mateus Hilberath Costa</Text>
                <Text>*  29/5/26</Text>
            </View>
        </View>
    );
}