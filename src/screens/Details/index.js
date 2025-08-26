import {View, Text, Image, } from "react-native";
import styles from "./style.js";
import { useRoute } from "@react-navigation/native";


export default function Detalhes(){
    const route = useRoute();

    return(
        <View style = {styles.container}> 
            <Text style = {styles.titulo}>{route.params.titulo}</Text>
            <Image style={styles.images} source={{uri: route.params.imagem}} />
            <Text style = {styles.nota}>{route.params.nota}</Text>
         <Text style = {styles.sinopse}>{route.params.sinopse}</Text>
            
        </View>
    )
}