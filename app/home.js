import { StyleSheet, Text, View, Image, Pressable, Alert ,ActivityIndicator} from "react-native";
import { router } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import AsyncStorage from "@react-native-async-storage/async-storage";


SplashScreen.preventAutoHideAsync();

export default function home(){

    const [getPercentage, setPercentage] = useState(0);
    const [getAction, setAction] = useState("");
    const [getStatus, setStatus] = useState("");
    const [pressed, setPressed] = useState(false);
    const [getAction2, setAction2] = useState("");
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [startPercentage, setStartPercentage] = useState(0);

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);

    

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await fetch(
                    "https://api.openweathermap.org/data/2.5/weather?q=Minuwangoda&appid=56843c8c02a41144cadb7acbaa96223a&units=metric"
                );
    
                if (!response.ok) {
                    throw new Error(`HTTP Error! status: ${response.status}`);
                }
    
                const data = await response.json();
                setWeatherData(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching weather data:", error);
                setLoading(false);
            }
        };
    
        fetchWeather();
    }, []);
    
    
    

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timer);
    }

    // Cleanup the timer on component unmount
    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

    const [loaded, error] = useFonts({
        "Quicksand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
        "Quicksand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
        "Quicksand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
        "Quicksand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
      });

      useEffect(()=>{
        async function fetchData() {

            let response = await fetch("http://192.168.8.187:8080/HydroGrow/Home", {
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                let json = await response.json();
                if (json.success) {
                 
                 //alert(json.status +" "+json.action);
                 setPercentage(parseFloat(json.percentage));
                 setAction(json.action);
                 setStatus(json.status);
                 
                } else {
                  console.log("not success");
                }
              } else {
                console.log("resp not okey");
              }
            
        }fetchData();
        setInterval(() => {
            fetchData();
          }, 2000);
        
      },[]);

      
    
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

      const clearsky  = require("../assets/images/sun.png");
      const fewclouds  = require("../assets/images/cloudy.png");
      const scatteredclouds  = require("../assets/images/clouds.png");
      const brokenclouds  = require("../assets/images/cloud.png");
      const rain  = require("../assets/images/cloud1.png");
      const thunderstorm  = require("../assets/images/storm.png");



    return(

        <View style={stylesheet.view1}>


            {/* Header - start */}
            <View style={stylesheet.view2}>

            <View style={stylesheet.view2_1}>
            <Image source={logo} style={stylesheet.image1} />
            <Text style={stylesheet.logotext1}>Hydro</Text><Text style={stylesheet.logotext2}>Grow</Text>
            </View>

            {/* <View style={stylesheet.view2_2}>
           
            <View style={stylesheet.view4}>
             <Text style={stylesheet.text2}>SD</Text>
            </View>
            <Text style={stylesheet.text3}>Savi@127</Text>
           
            </View> */}
            </View>
            {/* Header - close */}

            {/* Notofication - start */}

            {
                getStatus == "1" ?

                <View style={stylesheet.notificationView}>

                <View style={stylesheet.view3}>
                <FontAwesome6 
                size={22}
                name={"circle-exclamation"}
                color={"red"}
                />
               <Text style={[stylesheet.textB,stylesheet.text5_red]}>Low Soil Moisture Detected</Text>
                </View>
                
                <View style={stylesheet.view5}>
                <Text style={[stylesheet.textR,,stylesheet.text4]}>The soil moisture level is critically low. Manual or automatic watering may be needed</Text>
                </View>
 
 
                <Text style={[stylesheet.textB,stylesheet.text6]}> </Text>
               
             </View>
                 
                : getStatus == "2" ?

                <View style={stylesheet.notificationView}>

                <View style={stylesheet.view3}>
                <FontAwesome6 
                size={22}
                name={"circle-check"}
                color={"#46a51f"}
                />
               <Text style={[stylesheet.textB,stylesheet.text5_green]}>Waterng Process Completed</Text>
                </View>
                
                <View style={stylesheet.view5}>
                <Text style={[stylesheet.textR,,stylesheet.text4]}>The plants have been successfully watered. It has been confirmed that there is a healthy soil suitable for plant growth</Text>
                </View>
 
 
                <Text style={[stylesheet.textB,stylesheet.text6]}></Text>
               
             </View>

             :
             <View style={stylesheet.notificationView}>

        {loading ? (
            <ActivityIndicator size="large" color="#0000ff" />
        ) : weatherData && weatherData.main && weatherData.weather ? (
            <>
                <Text style={stylesheet.cityName}><FontAwesome6 
                size={20}
                name={"location-dot"}
                color={"red"}
                /> {weatherData.name}</Text>

                <View style={stylesheet.weatherView1}>
                    {
                        weatherData.weather[0].main == "Clear" ?
                        <Image source={clearsky} style={stylesheet.image2} />
                        :weatherData.weather[0].main == "Clouds" ?
                         <Image source={fewclouds} style={stylesheet.image2} />
                        :weatherData.weather[0].description == "broken clouds" ?
                        <Image source={brokenclouds} style={stylesheet.image2} />
                        :weatherData.weather[0].main == "Rain" ?
                        <Image source={rain} style={stylesheet.image2} />
                        :weatherData.weather[0].main == "Rain" ?
                        <Image source={rain} style={stylesheet.image2} />
                        :weatherData.weather[0].main == "Thunderstorm" ?
                        <Image source={thunderstorm} style={stylesheet.image2} />
                        :null
                    }
                

                <View>
                <Text style={stylesheet.weatherInfo}>{weatherData.main.temp}°C</Text>
                <Text style={stylesheet.weatherInfo}>{weatherData.weather[0].description}</Text>
                </View>
                
                </View>

               
                
            </>
        ) : (
            <Text style={stylesheet.errorText}>Failed to load weather data</Text>
        )}

            
          </View>


            }

            {/* <View style={stylesheet.notificationView}>

               <View style={stylesheet.view3}>
               <FontAwesome6 
               size={22}
               name={"circle-exclamation"}
               color={"red"}
               />
              <Text style={[stylesheet.textB,stylesheet.text5]}>{getStatus}</Text>
               </View>
               
               <View style={stylesheet.view5}>
               <Text style={[stylesheet.textR,,stylesheet.text4]}>{getAction}</Text>
               </View>


               <Text style={[stylesheet.textB,stylesheet.text6]}> 09:11 AM</Text>
              
            </View> */}

           
            {/* Notification - close */}

            {/* main - start */}

            <View style={stylesheet.mainView}>

                <Pressable style={[stylesheet.view6,stylesheet.view6_1]}>
                <Image source={plant} style={stylesheet.image2} />
                </Pressable>

                <Pressable style={stylesheet.view6} onPress={()=>{
                    router.push("histry");
                }}>
                <Image source={watertank} style={stylesheet.image2} />
                </Pressable>

            </View>

            <View style={stylesheet.view7}>
                <View style={stylesheet.view7_1}>

                <AnimatedCircularProgress
                    size={200} // Diameter of the circle
                    width={25} // Thickness of the arc
                    fill={getPercentage} // Percentage to fill
                    tintColor="#6ca5f5" // Arc color
                    backgroundColor="#fab457" // Background arc color
                >
                    {() => (
                   <Image source={percentageimg} style={stylesheet.image5} />
                    )}
               </AnimatedCircularProgress>

                </View>

                <View style={stylesheet.view7_2}>

                    <View style={stylesheet.view7_3}>
                        <Text style={stylesheet.textR}>Soil Moisture</Text>
                        <Text
                style={
                    getPercentage >= 60
                    ? stylesheet.text7_wet
                    : getPercentage >= 20
                    ? stylesheet.text7_middle
                    : stylesheet.text7_dry
                }
                >
                {getPercentage}%
                </Text>

                        <View style={stylesheet.view7_5}>
                        <Image source={soilhelth} style={stylesheet.image3} />
                        <Text style={getPercentage >= 60
                    ? stylesheet.greenText
                    : getPercentage >= 20
                    ? stylesheet.greenText
                    : stylesheet.redText}> 
                            {getPercentage >= 60
                            ? "Optimal Moisture"
                            : getPercentage >= 20
                            ? "Moderate Moisture"
                            : "Too Dry" }</Text>
                        </View>
                    </View>

                    <View style={stylesheet.view7_4}>

                    {getAction2 === "stop" ? (
                    <>
                        <Text style={stylesheet.textR}></Text>
                        <Text style={stylesheet.textB}></Text>
                    </>
                    ) : getAction2 === "start" ? (
                    <>
                        <Text style={stylesheet.textR}>Currently Watering</Text>
                        <Text style={stylesheet.textB}>{formatTime(seconds)} min</Text>
                    </>
                    ) : (
                    <>
                        <Text style={stylesheet.textR}>No Recent Activit</Text>
                        <Text style={stylesheet.textB}>Check System Status</Text>
                    </>
                    )}




                        

                        
                        {pressed ? (
                        <Pressable
                            style={stylesheet.btn1}
                            onPress={async() => {
                            setPressed(!pressed);
                            setAction2("stop");
                            handleReset();

                            let userJson = await AsyncStorage.getItem("user");
                            let user = JSON.parse(userJson);
                            let userId = user.id;

                            let response = await fetch("http://192.168.8.187:8080/HydroGrow/ControlPump" , {
                                method: "POST",
                                body: JSON.stringify({
                                    action: "stop",
                                    stop_percentage:getPercentage,
                                    start_percentage1:startPercentage,
                                    user:userId,
                                    
                                  }),
                                  headers: {
                                    "Content-Type": "application/json",
                                  },

                            });
                            }}
                        >
                            <Image source={tap} style={stylesheet.image4} />
                            <Text style={stylesheet.text8}>Stop Watering</Text>
                        </Pressable>
                        ) : getPercentage < 60 ? (
                        <Pressable
                            style={stylesheet.btn1}
                            onPress={async () => {
                            setPressed(!pressed);
                            setAction2("start");
                            handleStart();
                            setStartPercentage(getPercentage);

                            let response = await fetch("http://192.168.8.187:8080/HydroGrow/ControlPump" , {
                                method: "POST",
                                body: JSON.stringify({
                                    action: "start",
                                    start_percentage:getPercentage,
                                    
                                  }),
                                  headers: {
                                    "Content-Type": "application/json",
                                  },

                            });
     
                             

                            }}
                        >
                            <Image source={tap} style={stylesheet.image4} />
                            <Text style={stylesheet.text8}>Start Watering</Text>
                        </Pressable>
                        ) : 
                        <Pressable
                            style={stylesheet.btn1}
                            
                           
                        >
                            <Image source={tap} style={stylesheet.image4} />
                            <Text style={stylesheet.text8}>Watering Done</Text>
                        </Pressable>
                        }


                        {/* {
                           getPercentage >= 60
                           ? 
                           <Pressable style={stylesheet.btn1} >
                        <Image source={tap} style={stylesheet.image4} />
                        <Text style={stylesheet.text8}>Done Watering</Text>
                        </Pressable>
                           : 
                        <Pressable style={stylesheet.btn1} onPress={ async()=>{

                           let response = await fetch("http://192.168.8.187:8080/HydroGrow/ControlPump")

                        }}>
                        <Image source={tap} style={stylesheet.image4} />
                        <Text style={stylesheet.text8}>Start Watering</Text>
                        </Pressable>

                        } */}

                        


                    </View>

                </View>

            </View>


            {/* main - close */}
            
        </View>

    );
}

const stylesheet = StyleSheet.create({
    weatherView1:{
     flexDirection:"row",
     width:"80%",
     alignSelf:"center",
     alignItems:"flex-end",
     justifyContent:"flex-end"
    },
    cityName: {
        fontFamily:"Quicksand-Bold",
        marginBottom: 5,
        marginStart:10
    },
    weatherInfo: {
       
        color: '#555',
        fontFamily:"Quicksand-Regular",
        marginStart:10
        
    },
    btn1:{
        width:"100%",
        height:45,
        backgroundColor:"#5271ff",
        borderRadius:15,
        alignItems:"center",
        justifyContent:"center",
        flexDirection:"row",
        marginTop:25

    },

    greenText:{
        color:"#46a51f",
        fontSize:13,
        fontFamily:"Quicksand-Bold",
    },
    redText:{
        color:"red",
        fontSize:13,
        fontFamily:"Quicksand-Bold",
    },

    image4:{
        width:20,
        height:20,
        marginHorizontal:5
    },

    text8:{
        fontFamily:"Quicksand-Bold",
        color:"white",
        fontSize:12
    },

    view7:{

        width:"100%",
        height:440,
        backgroundColor:"white",
        marginVertical:30,
        alignSelf:"center",
        borderRadius:30,
        flexDirection:"column",
        columnGap:10,
        elevation: 5,

    },
    view7_5:{
        flex:1,
        flexDirection:"row",
        columnGap:5
        
        

    },
    image3:{
        width:25,
        height:25

    },
    view7_3:{
        flex:1,
        flexDirection:"column",
        justifyContent:"center",
       
    },

    text7_wet:{
    fontSize:40,
    //marginStart:20,
    color:"#5271ff",
    fontFamily:"Quicksand-Bold",
    },
    text7_dry:{
        fontSize:40,
        //marginStart:20,
        color:"red",
        fontFamily:"Quicksand-Bold",
     },
     text7_middle:{
        fontSize:40,
        //marginStart:20,
        color:"#fbc82e",
        fontFamily:"Quicksand-Bold",
    },

    
    view7_4:{
        flex:1,
        flexDirection:"column",
        alignItems:"flex-end"
    },

    view7_1:{
       width:"80%",
       height:250,
       //backgroundColor:"red",
       alignSelf:"center",
       marginTop:10,
       justifyContent:"center",
       alignItems:"center"
    },

    view7_2:{
        width:"90%",
        height:160,
       
        alignSelf:"center",
        marginTop:10,
        flexDirection:"row",
        
        
    },

    view6_1:{
    borderStyle:"solid",
    borderWidth:1,
    borderColor:"#46a51f",
    
    },
    
    
    image2:{
    width:60,
    height:60
    },
    view6:{
        width:80,
        height:80,
        backgroundColor:"white",
        borderRadius:20,
        justifyContent:"center",
        alignItems:"center",
        elevation: 5,

    },
    mainView:{
        flexDirection:"row",
        columnGap:20,
        width:"100%",
        height:80,
        justifyContent:"center",
        alignItems:"center",
        

    },

    textB:{
        fontFamily:"Quicksand-Bold",
    },
    textR:{
        fontFamily:"Quicksand-Regular", 
    },
    textM:{
        fontFamily:"Quicksand-Medium",
    },
    textL:{
        fontFamily:"Quicksand-Light",
    },

    
    view1:{
        flex:1,
        paddingHorizontal:10,
        paddingVertical:10,
         backgroundColor:"#e0ffd3"
    },
    view2:{
        width:"100%",
        height:70,
        flexDirection:"row",
        alignItems:"center",
        columnGap:10,
        
       
        
          
        
    },
    view2_1:{
     flex:5,
     flexDirection:"row",
     alignItems:"center"
     
    },

    logotext1:{
    fontSize:22,
    fontFamily:"Quicksand-Bold",
    color:"#5271ff",
    marginStart:5

    },
    logotext2:{
        fontSize:22,
        fontFamily:"Quicksand-Bold",
        color:"#46a51f"
    
        },
    view2_2:{

     flex:1,
     alignItems:"center",
     
     
     
    },
    text1:{
        fontSize:14,
        fontFamily:"Quicksand-Bold",
        },
    view4:{
        width:45,
        height:45,
        borderRadius:25,
        backgroundColor:"#fbc82e",
        justifyContent:"center",
        alignItems:"center"

    },
    text2:{
        fontSize:16,
        fontFamily:"Quicksand-Bold",
        color:"white"
    },
    image1:{
        width:70,
        height:70
    },
    text3:{
        fontSize:12,
        fontFamily:"Quicksand-Bold",
    },

    notificationView:{
        width:"100%",
        height:120,
        backgroundColor:"#ffffff",
        borderRadius:20,
        marginVertical:30,
        justifyContent:"center",
        padding:10,
        elevation: 5,


    },
    view3:{
        flex:1,
        flexDirection:"row",
        columnGap:10
        
    },


    text4:{
     fontSize:12,
     color:"black"
    },
   
    text5_red:{
        color:"red"
    },
    text5_green:{
        color:"#46a51f"
    },
    text5_blue:{
        color:"#5271ff"
    },
    text6:{
        color:"black",
        fontSize:12,
        alignSelf:"flex-end",
        
    },
    view5:{
        width:"90%",
        marginStart:20,
        
       
        
    }



});