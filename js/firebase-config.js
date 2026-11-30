export const firebaseConfig = {
  apiKey: "AIzaSyCpvzt2fER-vGzkPdSM4G3q6EaFHoN4oN8",
  authDomain: "zzsystem-c3838.firebaseapp.com",
  databaseURL: "https://zzsystem-c3838-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "zzsystem-c3838",
  storageBucket: "zzsystem-c3838.firebasestorage.app",
  messagingSenderId: "519032775328",
  appId: "1:519032775328:web:93c2402cc93da8095bdfc5",
  measurementId: "G-HJW09M617P"
};

// 自動檢查是否已填入真實的 Firebase 設定
export const isFirebaseConfigured = () => {
  return (
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY" &&
    firebaseConfig.databaseURL &&
    !firebaseConfig.databaseURL.includes("YOUR_PROJECT_ID")
  );
};
