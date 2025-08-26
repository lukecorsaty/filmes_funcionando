import REACT from "react";
 
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from "react-native";
import Header from './src/components/header/index.js'
import Search from "./src/components/searchbar/index.js";
import CardMovies from "./src/components/cardMovies/index.js";
import BannerFilmes from "./src/components/bannerFilmes/index.js";
import data from "./src/data/database.js"
import Routes from "./src/Routes/index.js";

export default function App() {
return(
    <Routes></Routes>
  )
}

const styles = StyleSheet.create({

  container:{
    display:'flex',
    alignItems:'center',
    backgroundColor:'black',
    
    flex:1
  }


})