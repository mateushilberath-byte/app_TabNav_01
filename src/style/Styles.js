import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
    Background: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#80b7d3'
    },
    Body: {
        backgroundColor: 'white',
        flex: 0.92,
        borderRadius: 12, 
        width: '90%',
        flexDirection: 'column',
        padding: 12,
        marginTop: 10,
        alignItems: 'center',
        justifyContent:'space-evenly'
    },
    HomeTitle: {
        fontSize: 40,
        fontWeight: "bold"
    },
    HomeTabTitle: {
        color:'blue',
        fontSize: 43,
        fontWeight: "bold"
    },
    ListTitle: {
        marginTop: 30,
        fontSize: 30,
        fontWeight: 'bold'
    },
    card: {
        width: '80%',
        height: 'auto',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderWidth: 3,
        borderRadius: 10
    },
    ContactTXT: {
        fontSize: 27,
        textAlign: 'left',
        marginBottom: 6
    }
})

export { Styles };