import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    //ทำงานทุกครั้งที่หน้าจอถูกโหลด
    const timer = setTimeout(() => {
      router.replace("/input"); //เปลี่ยนหน้าไปที่ input หลังจาก 3 วินาที
    }, 3000); //3000 มิลลิวินาที = 3 วินาที

    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/carloan.png")}
        style={styles.imglogo}
      />
      <Text style={styles.txtAppName}>Smart Auto Loan</Text>
      <Text style={styles.txtAppName2}>วางแผนออกรถฉบับมือโปร</Text>
      <ActivityIndicator
        size="large"
        color="#ffff"
        style={styles.activityIndicator}
      />{" "}
      //แสดงวงกลมหมุนๆ เพื่อบอกว่ากำลังโหลดอยู่
    </View>
  );
}

const styles = StyleSheet.create({
  activityIndicator: {
    paddingTop: 20,
  },
  imglogo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  txtAppName2: {
    fontSize: 18,
    color: "#777777",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1b1d29",
  },
  txtAppName: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
  },
});
