
#include <Arduino.h>
#include <WiFi.h>
#include <Firebase_ESP_Client.h>
#include <Adafruit_Sensor.h>
#include <DHT.h>
#include <Adafruit_BMP280.h>
#include "MAX30105.h"
#include "spo2_algorithm.h"

// Firebase addons
#include "addons/TokenHelper.h"
#include "addons/RTDBHelper.h"

// Wi-Fi
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// Firebase
#define API_KEY "YOUR_FIREBASE_API_KEY"
#define DATABASE_URL "YOUR_FIREBASE_DATABASE_URL"
#define USER_EMAIL "YOUR_FIREBASE_USER_EMAIL" 
#define USER_PASSWORD "YOUR_FIREBASE_USER_PASSWORD" 

FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

// DHT22
#define DHTPIN 3
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

// BMP280
Adafruit_BMP280 bmp;

// MAX30102
MAX30105 particleSensor;
const int SAMPLE_COUNT = 100;
uint32_t irBuffer[SAMPLE_COUNT];
uint32_t redBuffer[SAMPLE_COUNT];
int32_t spo2;
int8_t spo2Valid;
int32_t heartRate;
int8_t hrValid;

// Releu
#define RELAY_PIN 4
#define HUMIDITY_THRESHOLD 60.0

// Timere
unsigned long lastSend = 0;
const unsigned long SEND_INTERVAL = 20000;
bool loginOK = false;

void readSpo2AndHeartRate() {
  for (int discard = 0; discard < 5; discard++) {
    for (int i = 0; i < SAMPLE_COUNT; i++) {
      while (!particleSensor.available()) particleSensor.check();
      particleSensor.getRed();
      particleSensor.getIR();
      particleSensor.nextSample();
    }
  }

  for (int i = 0; i < SAMPLE_COUNT; i++) {
    while (!particleSensor.available()) particleSensor.check();
    redBuffer[i] = particleSensor.getRed();
    irBuffer[i] = particleSensor.getIR();
    particleSensor.nextSample();
  }

  maxim_heart_rate_and_oxygen_saturation(irBuffer, SAMPLE_COUNT, redBuffer,
                                         &spo2, &spo2Valid, &heartRate, &hrValid);
}

void setup() {
  Serial.begin(115200);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(300);
  }
  Serial.println("\nConnected to Wi-Fi");

  config.api_key = API_KEY;
  config.database_url = DATABASE_URL;
  config.token_status_callback = tokenStatusCallback;
  auth.user.email = USER_EMAIL;
  auth.user.password = USER_PASSWORD;

  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);

  Serial.print("Connecting to Firebase");
  while (auth.token.uid == "") {
    Serial.print(".");
    delay(500);
  }
  Serial.println("\n Autentificat cu succes!");
  loginOK = true;

  dht.begin();
  if (!bmp.begin(0x76)) {
    Serial.println("BMP280 not found!");
    while (1);
  }

  if (!particleSensor.begin(Wire, I2C_SPEED_STANDARD)) {
    Serial.println("MAX30102 not found.");
    while (1);
  }

  particleSensor.setup();
  particleSensor.setPulseAmplitudeRed(0x0A);
  particleSensor.setPulseAmplitudeGreen(0);

  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, HIGH);
}

void loop() {
  unsigned long currentMillis = millis();

  if (Firebase.ready() && loginOK) {
    if (currentMillis - lastSend > SEND_INTERVAL || lastSend == 0) {
      lastSend = currentMillis;

      float temperature = dht.readTemperature();
      float humidity = dht.readHumidity();
      float pressure_hPa = bmp.readPressure() / 100.0;
      float pressure_mmHg = pressure_hPa * 0.750062;
      float altitude = 44330 * (1.0 - pow(pressure_hPa / 1013.25, 1.0 / 5.255));

      readSpo2AndHeartRate();

      if (humidity > HUMIDITY_THRESHOLD) {
        digitalWrite(RELAY_PIN, LOW);
        delay(1000);
        digitalWrite(RELAY_PIN, HIGH);
      } else {
        digitalWrite(RELAY_PIN, HIGH);
      }

      Firebase.RTDB.setFloat(&fbdo, "senzori/temperatura", temperature);
      Firebase.RTDB.setFloat(&fbdo, "senzori/umiditate", humidity);
      Firebase.RTDB.setFloat(&fbdo, "senzori/presiune", pressure_mmHg);
      Firebase.RTDB.setFloat(&fbdo, "senzori/altitudine", altitude);
      Firebase.RTDB.setFloat(&fbdo, "senzori/puls", hrValid ? heartRate : 0);
      Firebase.RTDB.setFloat(&fbdo, "senzori/spo2", spo2Valid ? spo2 : 0);

      Serial.printf(" Data sent\nTemp: %.2f °C | Umid: %.2f %% | Pres: %.2f mmHg | Alt: %.2f m | HR: %d | SpO2: %d\n",
                    temperature, humidity, pressure_mmHg, altitude,
                    hrValid ? heartRate : 0,
                    spo2Valid ? spo2 : 0);
    }
  }
}
