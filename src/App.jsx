import './App.css';

// === Material-UI Components Import ===
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';
// === Material-UI Icons Import ===
import CloudIcon from '@mui/icons-material/Cloud';
import moment from "moment";
import { useTranslation } from 'react-i18next'; 
import "moment/min/locales";

// ضبط اللغة الابتدائية لـ moment خارج المكون تماماً من أجل الأداء
moment.locale("ar");

import axios from "axios";
let cancelAxios = null;

function App() {
  const { t, i18n } = useTranslation(); 
  const [locale, setLocale] = useState("ar");

  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: ""
  });
  // 💡 التعديل الأول: جعل القيمة الابتدائية للوقت ديناميكية ومباشرة لمنع التعليق والـ Loop
  const [dataAndTime, setDataAndTime] = useState(moment().format('MMMM Do YYYY, h:mm:ss a'));

  // دالة تحويل اللغات والوقت والاتجاهات عند الضغط على الزر
  function handelLanguegeClick(){
  if (locale == "en"){
    setLocale("ar");
    i18n.changeLanguage("ar");
    moment.locale("ar"); // تحويل لغة الوقت للعربية
    //  تحديث الوقت فوراً باللغة العربية
    setDataAndTime(moment().format('MMMM Do YYYY, h:mm:ss a')); 
  } else {
    setLocale("en");
    i18n.changeLanguage("en"); 
    moment.locale("en"); // تحويل لغة الوقت للإنجليزية
    // تحديث الوقت فوراً باللغة الإنجليزية
    setDataAndTime(moment().format('MMMM Do YYYY, h:mm:ss a')); 
  }
}

  // تأثير لمزامنة لغة i18next مع الـ State عند التغيير
  useEffect(() => {
    i18n.changeLanguage(locale);
  }, [locale]);

  // تأثير مخصص فقط لجلب البيانات من الـ API (نظيف وبدون أي دالة تحديث وقت تسبب تكرار)
  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=13.5667&lon=44.0333&appid=f28f00956bb047705a245ff7e800eb54",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          })
        }
        
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp, 
          min: min, 
          max: max,
          description: description,
          icon: responseIcon
        });
      })
      .catch(function (error) {
        console.log(error);
      });

    return () => {
      console.log("Canceling");
      if (cancelAxios) cancelAxios();
    };
  }, []);



  return (
    <div className="App">
      
      {/* Content Container */}
      <div 
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column"
        }}
      >
        
        {/* Main Container from MUI */}
        <Container maxWidth="sm">
          
          {/* Weather Card Box */}
          <div 
            className="Card"
            dir={locale == "ar" ? "rtl" : "ltr"}
            style={{
             background: "rgb(28 52 91 / 36%)",
    color: "white",
    padding: "20px", // زيادة الحواف الداخلية لتغطية أفضل
    borderRadius: "15px",
    boxShadow: "0px 11px 1px rgb(0 0 0 / 5%)",
    width: "100%", // 💡 يضمن فرش البطاقة بالكامل على شاشة الهاتف
    maxWidth: "500px", // 💡 يمنع البطاقة من التمدد بشكل قبيح على اللاب توب
    boxSizing: "border-box",
            }}
          >
            
            {/* Card Content */}
            <div className="content">
              
              {/* Header Section: City & Time */}
              <div 
                dir={locale == "ar" ? "rtl" : "ltr"}
                style={{
                  display: "flex",
                  alignItems: "end",
                  justifyContent: "start",
                }}
              >
                <Typography variant="h2" 
                  style={{
                    marginRight: "20px", 
                    marginLeft: locale == "en" ? "20px" : "0px", // موازنة الهوامش حسب الاتجاه
                    fontWeight: "600",
                    color: "white"
                  }}
                >
                  {t("Taizz")}
                </Typography>
                
                <Typography variant="h5" style={{ marginRight: "20px" }}>
                  {dataAndTime}
                </Typography>
              </div>

              <hr />

              {/* Body Section: Degree & Description */}
              <div 
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  alignItems: "center"
                }}
              >
                
                {/* Right Side: Temperature Details */}
                <div 
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    justifyContent: "center"
                  }}
                >
                  
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <Typography variant="h1" style={{ color: "white" }}>
                      {temp.number}
                    </Typography>

                    {temp.icon && (
                      <img 
                        src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`}
                        alt="weather icon"
                        style={{ width: "90px", height: "90px" }}
                      />
                    )}
                  </div>
                  
                  <Typography variant="h6">
                    {t(temp.description)}
                  </Typography>
                  
                  {/* Min and Max Temperatures */}
                  <div 
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <h5>{t("min")}: {temp.min}</h5>
                    <h5 style={{ margin: "0 10px" }}>|</h5>
                    <h5>{t("max")}: {temp.max}</h5>
                  </div>

                </div>

                {/* Left Side: Cloud Icon */}
                <CloudIcon style={{ fontSize: "200px", color: "white" }} />

              </div>

            </div>

          </div>

          {/* Translation Button Container */}
          <div 
            dir={locale == "ar" ? "rtl" : "ltr"}
            style={{
              display: "flex",
              justifyContent: "end",
              width: "100%",
              marginTop: "20px"
            }}
          >
            <Button variant="text" onClick={handelLanguegeClick} style={{ color: "white", fontWeight: "bold" }}>
              {locale == "en" ? "العربية" : "English"}
            </Button>
          </div>

        </Container>

      </div>

    </div>
  );
}

export default App;