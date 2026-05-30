import React from "react";
import { View, Text, TextInput, Button} from "react-native";
import { Styles } from "../style/Styles";

export default function Contactus() {
    return(
        <View style={Styles.Background}>
            <View style={Styles.Body}>
                <Text style={Styles.HomeTitle}>Entre em Contato</Text>
                <View style={{width: "700px", height: 'auto', backgroundColor: 'grey', flexDirection: 'column', borderRadius: 12}}>
                    <Text style={{fontSize: 35, fontWeight: 'bold', textAlign:'left', marginBottom: 15}}>Informações de contato</Text>
                    <Text style={Styles.ContactTXT}>E-mail: email-do-dono@genericomail.com</Text>
                    <Text style={Styles.ContactTXT}>Celular: (68) 43-1278-5690 (número inventado)</Text>
                    <Text style={Styles.ContactTXT}>Linkedin: link-do-linkedin.com</Text>
                    <Text style={Styles.ContactTXT}>Instagram: link-do-instagram.com</Text>
                    <Text style={Styles.ContactTXT}>Youtube: link-do-youtube.com</Text>
                </View>
                <Text style={Styles.HomeTitle}>Envie uma mensagem</Text>
                <TextInput style={{backgroundColor: 'white', borderWidth: 2, width: '300px'}}
                placeholder="Seu nome aqui"/>
                <TextInput style={{backgroundColor: 'white', borderWidth: 2, width: '300px', height: '500px'}}
                placeholder="Sua mensagem aqui"/>
                <Button title="Enviar"/>
            </View>
        </View>
    );
}