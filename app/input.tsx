import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Input() {
  return (
    <ScrollView style={styles.container}>
      //ส่วนของHeader
      <View style={styles.headerInput}>
        <Image
          source={{
            uri: "https://images.pexels.com/photos/244280/pexels-photo-244280.jpeg",
          }}
          style={styles.imglogo}
        />
      </View>
      <View style={styles.backgroundInput}>
        //ส่วนของชื่อแอป
        <Text style={styles.appName}>คำนวณค่างวดรถ</Text>
        //ส่วนของข้อความราคารถ
        <Text style={styles.txtLabel}>ราคารถ (บาท)</Text>
        //ส่วนของช่องป้อนข้อมูลราคารถ
        <View style={styles.carInputContainer}>
          <TextInput
            style={styles.carInput}
            keyboardType="numeric"
            placeholder="เช่น 850000"
          ></TextInput>
        </View>
        //ส่วนของการเลือกข้อมูลเงินดาวน์
        <View>
          <Text style={styles.txtLabel}>เลือกเงินดาวน์(%)</Text>
          <View style={styles.carInputContainer}>
            <TouchableOpacity style={styles.cmInput}>
              <Text>5%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>10%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>15%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>20%</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>30%</Text>
            </TouchableOpacity>
          </View>
        </View>
        //ส่วนของการเลือกข้อมูลระยะเวลาผ่อนชำระ
        <View>
          <Text style={styles.txtLabel}>ระยะเวลาผ่อน(งวด)</Text>
          <View style={styles.carInputContainer}>
            <TouchableOpacity style={styles.cmInput}>
              <Text>24</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>36</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>48</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>60</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cmInput}>
              <Text>72</Text>
            </TouchableOpacity>
          </View>
        </View>
        //ส่วนของการเลือกข้อมูลอัตราดอกเบี้ย
        <Text style={styles.txtLabel}>ดอกเบี้ย (% ต่อปี)</Text>
        <View style={styles.carInputContainer}>
          <TextInput
            style={styles.carInput}
            keyboardType="numeric"
            placeholder="เช่น 2.59"
          ></TextInput>
        </View>
        //ส่วนของปุ่มคำนวณ
        <TouchableOpacity style={styles.btcar}>
          <Text style={styles.txtbtcar}>คำนวณค่างวด</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  txtbtcar: {
    color: "#ffffff",
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
  },

  btcar: {
    backgroundColor: "#2d3149",
    marginHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 30,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    elevation: 6,
  },

  cmInput: {
    width: 70,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    borderColor: "#dddddd",
    borderWidth: 1,
    borderRadius: 25,
    marginHorizontal: 6,
    marginTop: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },

  carInputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Kanit_400Regular",
    marginTop: 8,
  },

  carInput: {
    width: "90%",
    height: 52,
    fontFamily: "Kanit_400Regular",
    backgroundColor: "#fafafa",
    borderColor: "#dddddd",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 15,
    fontSize: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  txtLabel: {
    fontSize: 17,
    fontFamily: "Kanit_700Bold",
    color: "#444444",
    marginTop: 18,
    marginLeft: 22,
  },

  backgroundInput: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 25,
    paddingBottom: 40,
    minHeight: 700,
  },

  appName: {
    fontSize: 28,
    fontFamily: "Kanit_700Bold",
    color: "#1b1d29",
    marginTop: 10,
    marginLeft: 22,
    marginBottom: 10,
  },

  imglogo: {
    width: "100%",
    height: "100%",
  },

  headerInput: {
    height: 230,
  },

  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
});
