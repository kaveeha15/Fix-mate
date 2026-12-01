import { BG } from "@/constants/Colors";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { services } from "../../constants/data";
import Ionicons from "@react-native-vector-icons/ionicons";
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Home = () => {
  const navigate=useRouter()
 
  return (
    <SafeAreaView style={styles.screen}>
      <View className="heading flex-row mx-5 justify-between ">
        <View className="flex-row gap-3 items-center justify-center">
          <Ionicons name="home" size={20}/>
          <Text>FIXMATE</Text>
        </View>
        <View className="flex-row gap-3 items-center justify-center">
          <Ionicons name="filter"size={20}/>
         <View className="bg-indigo-200 p-2 rounded-full"><Ionicons name="person" size={20}/></View>
        </View>
      </View>
      <View style={styles.title_container} >
        <Text>Good to see you</Text>
        <Text style={styles.title} className="text-[#080808] font-semibold">All your service in one place</Text>
      </View>
      <View style={styles.searchBar} className="flex-row gap-3 items-center bg-white rounded-2xl mx-5 border-indigo-950">
        <Ionicons name="search" size={20}/>
        <TextInput style={styles.search} className="flex-1">Search for a service</TextInput>
        <Ionicons name="filter" size={20}/>
      </View>
     <View>
 <View>
  <ScrollView className=" p-2">
    {services.map((service) => (
      <TouchableOpacity
        key={service.iconName}
        className=" flex-row w-30 h-10 bg-indigo-100 rounded-lg items-center justify-center mx-2 gap-2"
      >
        <MaterialIcons
          name={service.iconName}
          size={20}
          color="#141F66"
        />

        <Text className="text-indigo-950 text-xs text-center">
          {service.title}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>
</View>
       
      <View style={styles.box}>
        <View className="flex-1">
          <Text style={styles.box1Text}>Smart Home Repair & Service Platform</Text>
          <Text style={styles.box1Text2}>Find trusted professionals for your home repair needs.</Text>
        </View>
        <View >
          <Text className="w-30 h-20">image</Text>
        </View>
      </View>
      <View style={styles.box2}>
        <Text className="text-indigo-950">What needs fixing?</Text>
        <Text className="text-indigo-950">See all</Text>
      </View>
      
      <View style={styles.box3}>
        <Text className="text-white">image</Text>
        <Text className=" w-60 text-white">Verified Technicians Trusted & Professional</Text>
        <Text className="text-white">image</Text>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen:{
    backgroundColor:BG
  },
  title_container: {
    display: 'flex',
    margin: 20,
    paddingTop:20,
   
  },
  title: {
    
    fontWeight: 'bold',
    fontSize: 25
  },
  searchBar: {
    display: 'flex',
    padding:5,

  },
  search: {
    fontSize: 15,
    color: '#141F66'
  },
  box: {
    backgroundColor: '#141F66',
    margin: 20,
    padding: 15,
    display: 'flex',
    flexDirection: 'row',
    borderRadius:10,
    width:'100px'
  },
  box1Text: {
    color: 'white',
    fontSize:25
  },
  box1Text2: {
    color: 'white',
    fontSize:15
  },
  box2: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent:'space-between',
    margin:20
  },

  list: {
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    width:85,
    backgroundColor:'#E0DFFB',
    cursor:'pointer',
    height: 80,
    borderRadius:10,
    
  },
  box3:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#141F66',
    borderRadius:10,
    width:'100px',
    margin:20,
    padding:40,
    gap:10
  }

})
export default Home;

