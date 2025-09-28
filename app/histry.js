import { StyleSheet, Text, View, Image, Pressable, Alert,ScrollView } from "react-native";
import { router } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { LineChart } from "react-native-chart-kit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Table, Row, Rows } from 'react-native-table-component';

SplashScreen.preventAutoHideAsync();

export default function histry() {

  const [getPercentageList, setPercentageList] = useState([]);
  const [getUpdatedPercentageList, setUpdatedPercentageList] = useState([]);
  const [getName, setName] = useState("");

  const tableHead = ['Start Time', 'Befor', 'After'];
  const [tableData, setTableData] = useState([]);
  // const tableData = [
  //   [1, 'John Doe', 30],
  //   [2, 'Jane Smith', 25],
  //   [3, 'Tom Johnson', 35],
  //   [1, 'John Doe', 30],
  //   [2, 'Jane Smith', 25],
  //   [3, 'Tom Johnson', 35],
  //   [1, 'John Doe', 30],
  //   [2, 'Jane Smith', 25],
  //   [3, 'Tom Johnson', 35],
    
  // ];

  const [loaded, error] = useFonts({
    "Quicksand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
    "Quicksand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
    "Quicksand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
    "Quicksand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
  });

  useEffect(
    () => {
    async function checkUser() {
      try {
        let userJson = await AsyncStorage.getItem("user");
        if (userJson != null) {
          let user = JSON.parse(userJson);
          let user_name = user.username;
          setName(user_name);
        }
      } catch (error) {
        console.log(error);
      }
    }
    checkUser();
  },[]
);

  useEffect(()=>{

    async function fetchArray1() {
    let userJson = await AsyncStorage.getItem("user");
    let user = JSON.parse(userJson);

    let response = await fetch("http://192.168.8.187:8080/HydroGrow/loadWteringHistory?user_id="+user.id );

    if (response.ok) {
      let json = await response.json();
     if(json.success){

      let pArray = json.percentageArray;
      setPercentageList(pArray);

      console.log(pArray);
      console.log(getPercentageList);

     }else{
      console.log("not success");
     }
    }else{
      console.log("not ok");
    }

    }
    fetchArray1();
  },[]);

  useEffect(() => {
    async function fetchData() {

      let userJson = await AsyncStorage.getItem("user");
    let user = JSON.parse(userJson);

      let response = await fetch("http://192.168.8.187:8080/HydroGrow/LoadTimetable?user_id="+user.id);

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          const mappedData = data.jsonTimeArray.map(item => [
            item.date, // Start Time
            item.befor+"%", // Befor
            item.after+"%", // After
          ]);
          setTableData(mappedData);
        }
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    console.log("Updated percentageList:", getPercentageList);
   
  }, [getPercentageList]);  // This runs every time getPercentageList changes
  

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  if (!loaded && !error) {
    return null;
  }

  const logo = require("../assets/images/logo2.png");
  const watertank = require("../assets/images/analytics.png");
  const plant = require("../assets/images/plant.png");
  const soilhelth = require("../assets/images/soil-health.png");
  const tap = require("../assets/images/faucet.png");
  const percentageimg = require("../assets/images/humidity.png");

  return (
    <View style={stylesheet.view1}>
      {/* Header - start */}
      <View style={stylesheet.view2}>
        <View style={stylesheet.view2_1}>
          <Image source={logo} style={stylesheet.image1} />
          <Text style={stylesheet.logotext1}>Hydro</Text>
          <Text style={stylesheet.logotext2}>Grow</Text>
        </View>

        <View style={stylesheet.view2_2}>
          <View style={stylesheet.view4}>
            <Text style={stylesheet.text2}>G</Text>
          </View>
          <Text style={stylesheet.text3}>{getName}</Text>
        </View>
      </View>
      {/* Header - close */}

      <View style={stylesheet.view7}>

       <Text style={stylesheet.ht1}>Today Soil Moisture Summary</Text>

        <LineChart
          data={{
            // Time labels
            datasets: [
              {
                data:getPercentageList.length > 0 ? getPercentageList : [0, 0, 0, 0, 0, 0, 0, 0,], // Soil moisture levels
                color: () => `rgba(54, 162, 235, 1)`, // Line color
                strokeWidth: 2, // Thickness of the line
              },
            ],
          }}
          width={360} // Width of the chart
          height={230} // Height of the chart
          yAxisSuffix="%"
          chartConfig={{
            backgroundColor: "#ffffff",
            backgroundGradientFrom: "#ffffff",
            backgroundGradientTo: "#ffffff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 10,
            },
            propsForDots: {
              r: "6", // Dot radius
              strokeWidth: "2",
              stroke: "#46a51f", // Dot stroke color
            },
          }}
          bezier // Smooth curves
          style={{
            marginVertical: 10,
            borderRadius: 10,
          }}
        />
      </View>

      <View style={stylesheet.view8}>

        <Text style={stylesheet.ht1}>Watering Timetable</Text>

        <View>
         
          <Table>
            <Row data={tableHead} style={{ height: 40, backgroundColor: '#e0ffd3' }} textStyle={{ textAlign: 'center',fontFamily: "Quicksand-Bold"  }} />
            <ScrollView style={stylesheet.view8_1}>
            <Rows data={tableData} textStyle={{ textAlign: 'center', padding: 5 ,fontFamily: "Quicksand-Regular" }} style={{ backgroundColor: '#f1f1f1' }}/>
            </ScrollView>
          </Table>
         
          
    </View>

      </View>


      {/* main - close */}
    </View>
  );
}

const stylesheet = StyleSheet.create({

  view8_1:{
height:220
  },
    ht1:{
        fontFamily: "Quicksand-Bold",
        marginStart:20,
        fontSize:16,
        color:"#46a51f"
    },
  btn1: {
    width: "100%",
    height: 45,
    backgroundColor: "#5271ff",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 25,
  },

  greenText: {
    color: "#46a51f",
    fontSize: 13,
    fontFamily: "Quicksand-Bold",
  },
  redText: {
    color: "red",
    fontSize: 13,
    fontFamily: "Quicksand-Bold",
  },

  image4: {
    width: 20,
    height: 20,
    marginHorizontal: 5,
  },

  text8: {
    fontFamily: "Quicksand-Bold",
    color: "white",
    fontSize: 12,
  },

  view7: {
    width: "100%",
    height: 340,
    backgroundColor: "white",
    marginTop: 30,
    marginBottom:10,
    alignSelf: "center",
    borderRadius: 30,
    flexDirection: "column",
    rowGap:30,
    elevation: 5,
    justifyContent:"center",

  },
  view8: {
    width: "100%",
    height: 360,
    backgroundColor: "white",
    
    alignSelf: "center",
    borderRadius: 30,
    flexDirection: "column",
    rowGap:30,
    elevation: 5,
    padding:20,

  },
  view7_5: {
    flex: 1,
    flexDirection: "row",
    columnGap: 5,
  },
  image3: {
    width: 25,
    height: 25,
  },
  view7_3: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },

  text7_wet: {
    fontSize: 40,
    //marginStart:20,
    color: "#5271ff",
    fontFamily: "Quicksand-Bold",
  },
  text7_dry: {
    fontSize: 40,
    //marginStart:20,
    color: "red",
    fontFamily: "Quicksand-Bold",
  },
  text7_middle: {
    fontSize: 40,
    //marginStart:20,
    color: "#fbc82e",
    fontFamily: "Quicksand-Bold",
  },

  view7_4: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-end",
  },

  view7_1: {
    width: "80%",
    height: 250,
    //backgroundColor:"red",
    alignSelf: "center",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  view7_2: {
    width: "90%",
    height: 160,

    alignSelf: "center",
    marginTop: 10,
    flexDirection: "row",
  },

  view6_1: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#46a51f",
  },

  image2: {
    width: 60,
    height: 60,
  },
  view6: {
    width: 80,
    height: 80,
    backgroundColor: "white",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  mainView: {
    flexDirection: "row",
    columnGap: 20,
    width: "100%",
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },

  textB: {
    fontFamily: "Quicksand-Bold",
  },
  textR: {
    fontFamily: "Quicksand-Regular",
  },
  textM: {
    fontFamily: "Quicksand-Medium",
  },
  textL: {
    fontFamily: "Quicksand-Light",
  },

  view1: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "#e0ffd3",
  },
  view2: {
    width: "100%",
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  view2_1: {
    flex: 5,
    flexDirection: "row",
    alignItems: "center",
  },

  logotext1: {
    fontSize: 22,
    fontFamily: "Quicksand-Bold",
    color: "#5271ff",
    marginStart: 5,
  },
  logotext2: {
    fontSize: 22,
    fontFamily: "Quicksand-Bold",
    color: "#46a51f",
  },
  view2_2: {
    flex: 1,
    alignItems: "center",
  },
  text1: {
    fontSize: 14,
    fontFamily: "Quicksand-Bold",
  },
  view4: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#fbc82e",
    justifyContent: "center",
    alignItems: "center",
  },
  text2: {
    fontSize: 16,
    fontFamily: "Quicksand-Bold",
    color: "white",
  },
  image1: {
    width: 70,
    height: 70,
  },
  text3: {
    fontSize: 12,
    fontFamily: "Quicksand-Bold",
  },

  notificationView: {
    width: "100%",
    height: 120,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    marginVertical: 30,
    justifyContent: "center",
    padding: 10,
    elevation: 5,
  },
  view3: {
    flex: 1,
    flexDirection: "row",
    columnGap: 10,
  },

  text4: {
    fontSize: 12,
    color: "black",
  },

  text5_red: {
    color: "red",
  },
  text5_green: {
    color: "#46a51f",
  },
  text5_blue: {
    color: "#5271ff",
  },
  text6: {
    color: "black",
    fontSize: 12,
    alignSelf: "flex-end",
  },
  view5: {
    width: "90%",
    marginStart: 20,
  },
});
