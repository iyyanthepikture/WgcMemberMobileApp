
import React, { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, BackHandler, Dimensions, Alert, Platform, ToastAndroid, Text } from 'react-native';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { WebView } from 'react-native-webview';

// const BASE_URL_RELEASE = "https://theexammate.com:8092/"
const BASE_URL_RELEASE = "https://wellingtongymkhanaclub.com/"



const Webview = () => {
  const webviewRef = useRef(null);
  const [state,setState] = useState({
    isStopNavigation:'N'
  })
  const {isStopNavigation} = state;
  const [canGoBack, setCanGoBack] = useState(false);
  const [permission, setPermission] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const [isBack,setBack] = useState(false);
  const [postMessage,setPostMessage] = useState(0);
  // const [source, setSource] = useState({ uri: 'https://wellingtongymkhanaclub.com/' });
  const [source, setSource] = useState({ uri: BASE_URL_RELEASE });
    const homeUrl = BASE_URL_RELEASE;
  const homeUrl2 = `${BASE_URL_RELEASE}member-dashboard`
  // const homeUrl = 'https://wellingtongymkhanaclub.com/';
  // const homeUrl2 = 'https://wellingtongymkhanaclub.com/member-dashboard'

  const blockedUri = [`${BASE_URL_RELEASE}member-room`,`${BASE_URL_RELEASE}rooms_list`,`${BASE_URL_RELEASE}golf-bookinglist`,
    `${BASE_URL_RELEASE}member-kot`,`${BASE_URL_RELEASE}account_view`,`${BASE_URL_RELEASE}member-event`,`${BASE_URL_RELEASE}chat-page`,
  `${BASE_URL_RELEASE}changepassword`,`${BASE_URL_RELEASE}member-about`] 

console.log(currentUrl,"currentUrl");


  
  // const homeUrl = 'http://154.61.80.127:8092/';
  // const homeUrl2 = 'http://154.61.80.127:8092/member-dashboard'

  // console.log(currentUrl,"currentUrl");

  
  useEffect(() => {
    // getPermission();
      const backAction = () => {
        console.log(isStopNavigation == "N");
        
        if(isStopNavigation == 'N'){

          if(currentUrl === homeUrl || currentUrl === homeUrl2){
            setBack(true)
            if(isBack){
              BackHandler.exitApp();
              setBack(false)
            }else{
              ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
            }
            
            return true;
          }else if(canGoBack && currentUrl !== homeUrl){
            const isSome = blockedUri.some(item => item === currentUrl)
            if (isSome) {
              // webviewRef.current.stopLoading(); 
              // webviewRef.current.loadUrl(homeUrl);
              setSource({uri:homeUrl})
            }else{
              webviewRef.current.goBack();
            }
            setBack(false)
            return true
          }else{
            setBack(false)
          }
        }else{
          console.log("SINNGam");
        //   ToastAndroid.show('Please close the modal', ToastAndroid.SHORT);
        //   return true;
          // ToastAndroid.show('Please close the modal', ToastAndroid.SHORT);
          setSource({uri:currentUrl})
          
        }
  
      };
  
      const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
  
      return () => backHandler.remove();
 
  }, [canGoBack, currentUrl,isBack]);


  




  const onMessage = (event) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      if (message.modalOpen !== undefined) {
        setModalOpen(message.modalOpen);
      }
    } catch (error) {
    }
  };
  

  const getPermission = async () => {
    const cameraResult = await check(PERMISSIONS.ANDROID.CAMERA);
    handlePermission(cameraResult);
  };

  const handlePermission = (status) => {
    switch (status) {
      case RESULTS.UNAVAILABLE:
        Alert.alert('Camera is not available on this device');
        break;
      case RESULTS.DENIED:
        requestCameraPermission();
        break;
      case RESULTS.LIMITED:
        Alert.alert('Camera permission is limited');
        break;
      case RESULTS.GRANTED:
        setPermission(true);
        break;
      case RESULTS.BLOCKED:
        Alert.alert('Camera Permission', 'Camera access is blocked. Please allow camera access from settings.', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => openSettings() },
        ]);
        setPermission(true);
        break;
    }
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const cameraResult = await request(PERMISSIONS.ANDROID.CAMERA);
      handlePermission(cameraResult);
    }
  };

  // const handleMessage = (event) => {
  //   console.log("KLFNKJFVJF");
    
  //   const message = event.nativeEvent.data;
  //   console.log(message,"MESSAGEEEE");
    
  //   setPostMessage(message)
  //   // if (message === 'swipeLeft') {
  //   //   webviewRef.current.goBack();
  //   // } else if (message === 'swipeRight') {
  //   //   webviewRef.current.goForward();
  //   // }
  // };

  
  
  const handleMessage = (event) => {
    const messageFromWeb = event.nativeEvent.data;
    console.log(messageFromWeb);
    
    setState(prev=>({...prev,isStopNavigation:messageFromWeb}));
    if(messageFromWeb == 'Y'){
      setCanGoBack(false);
    }else{
      setCanGoBack(true);
    }
    
   
    // Alert.alert("Message from Webpage", messageFromWeb);
   
  };

  const isOnHomePage = () => {
    const normalizedCurrentUrl = currentUrl.replace(/\/$/, ''); 
    const normalizedHomeUrl = homeUrl.replace(/\/$/, '');
    return normalizedCurrentUrl === normalizedHomeUrl;  
  };

  if (false) return null; 

//   const injectedJavaScript = `
//   (function() {
//     window.ReactNativeWebView = window.ReactNativeWebView || {
//       postMessage: function(data) {
//         window.parent.postMessage(data, '*');
//       }
//     };
//     console.log('SUPER GREATE')
//   })();
// `;

const injectJavaScript = () => {
  const script = `
    window.ReactNativeWebView.postMessage("hi man");
  `;
  webviewRef.current.injectJavaScript(script);
};
  // const a = "This is Simeon \n how are you"
  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        source={{ uri: source.uri }}
        onError={(error) => console.error('WebView Error:', error)}
        onNavigationStateChange={(navState) => {
            setCanGoBack(navState.canGoBack);
            setCurrentUrl(navState.url); 
            if (navState.url === blockedUri) {

            }else{
              setSource({uri:navState.url})
            }
          
          
         
        }}
        // injectedJavaScript={injectedJavaScript}
        // injectedJavaScript={`
        //   window.ReactNativeWebView.postMessage("Hello from the webpage!");
        //   setTimeout(() => {
        //     window.ReactNativeWebView.postMessage("Hello from the webpage!");
        //   }, 3000);
        // `}
        // javaScriptEnabled={true}
        // onLoad={() => injectJavaScript()}
        onMessage={handleMessage}
        mixedContentMode="always"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
  },
  cameraPreview: {
    width: '100%',
    height: Dimensions.get('window').height,
    position: 'absolute',
  },
});

export default Webview;

