import React from "react";
import {View, Text, FlatList} from "react-native";
import { Styles } from "../style/Styles";
import people from "../data/people.json"

export default function List() {
    function GetId(item) {
        return item.id;
    }
    function RenderItem({item}) {
        return(
            <View style={Styles.card}>
                <Text>Nome: {item.name}</Text>
                <Text>Departamento: {item.dep}</Text>
                <Text>Salário: {item.Pay}</Text>
            </View>
        );
    }
    function RenderSeparator() {
        return(
            <View style={{height: 8}}></View>
        );
    }
    return(
        <View style={Styles.Background}>
            <View style={Styles.Body}>
            <Text style={Styles.ListTitle}>Empregados</Text>
            <FlatList style={{flex: 0.8}}
            contentContainerStyle={{width: '500px', borderWidth: 2, borderRadius: 8, backgroundColor: 'grey'}}
            data={people}
            keyExtractor={GetId}
            renderItem={RenderItem}
            ItemSeparatorComponent={RenderSeparator}/>
            </View>
        </View>
    );
}