import {Image, StyleSheet, Text, View, ActivityIndicator} from 'react-native';
import React, {useEffect, useState} from 'react';
import Webview from './Webview';
import { Camera } from 'react-native-vision-camera';


const Splash = ({navigation}) => {

  

  useEffect(() => {
    
    setTimeout(() => {
      navigation.replace('Webview');
    }, 3000);
    // getPermission()
  });
  const getPermission = async() => {
    const data1 = await Camera.requestCameraPermission();
  }
  

  return (
    <View
      style={{
        alignContent: 'center',
        justifyContent: 'center',
        height: '100%',
        backgroundColor: 'white',
        width:"100%"
      }}>
      <Image
        source={require('../../assets/wellington2.png')}
        style={{alignSelf: 'center', height: 200, width: 200}}
        resizeMode="contain"
      />
      <View style={{alignItems: 'center', marginBottom: 20}}>
        {/* <Text style={{color: 'orange', fontWeight: '700', fontSize: 30}}>
          Club
          <Text style={{color: 'green', fontWeight: '700', fontSize: 30}}>
            {' '}
            World{' '}
            <Text style={{color: 'blue', fontWeight: '700', fontSize: 30}}>
              Mate
            </Text>
          </Text>
        </Text> */}
      </View>
      <ActivityIndicator size="large" color="black" />
      <View
        style={{
          position: 'absolute',
          bottom: 10,
          width: '100%',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'black' }}>Powered by ClubWorld</Text>
      </View>
    </View>
  );
};

export default Splash;

// "@react-native-permissions/react-native-permissions": "^4.0.1"