// ============================================================================
// Firebase 設定檔
// 請前往 Firebase Console (https://console.firebase.google.com/) 建立專案後，
// 將網頁應用程式的 firebaseConfig 貼上並覆蓋下方內容。
// ============================================================================

const firebaseConfig = {
  apiKey: "AIzaSyCpvzt2fER-vGzkPdSM4G3q6EaFHoN4oN8",
  authDomain: "zzsystem-c3838.firebaseapp.com",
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
