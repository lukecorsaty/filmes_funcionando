
import { StyleSheet } from "react-native";
import { View } from "react-native-web";
 
<style>
@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&display=swap');
</style>

const styles = StyleSheet.create({
 
 container:{
    display:'flex',
    alignItems:'center',
    flex:1,
    justifyContent: 'center',
    backgroundColor:'black'
  },

titulo:{
      fontSize:30,
        color:'white',
        marginTop:15,
        fontWeight:'Bold'
},
 
nota:{
         fontSize:30,
        color:'white',
        marginTop:15,
 
        fontWeight:'Bold'
},

sinopse:{
     display:'flex',
    alignItems:'center',
    flex:1,
    justifyContent: 'center',
         fontSize:18,
        color:'white',
        marginTop:15,
        
},
 
images:{
    width: '60%',
    height:'60vh',
    borderRadius: '8px'
 
},


})

export default styles;