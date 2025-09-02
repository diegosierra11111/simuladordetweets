import React, { useState, useEffect } from "react";
import { Container, Snackbar } from "@mui/material";
import Header from "./components/Headers";
import SendTweet from "./components/SendTweet/SendTweet";
import ListTweets from "./components/ListTweets/ListTweets"; 
import { TWEETS_STORAGE } from "./utils/contants";

function App() {
  const [toastProps, setToastProps] = useState({
    open: false,
    text: null
  });

  const [allTweets, setAllTweets] = useState([]);

  // 🔹 Recuperamos los tweets guardados en localStorage al cargar la app
  useEffect(() => {
    const AllTweetsStorage = localStorage.getItem(TWEETS_STORAGE);
    const allTweetsArray = JSON.parse(AllTweetsStorage) || [];
    setAllTweets(allTweetsArray);
  }, []);

  // 🔹 Función para borrar un tweet
  const deleteTweet = (index) => {
    const newTweets = [...allTweets];
    newTweets.splice(index, 1); // eliminamos el tweet
    setAllTweets(newTweets);
    localStorage.setItem(TWEETS_STORAGE, JSON.stringify(newTweets)); // actualizamos localStorage
    setToastProps({ open: true, text: "Tweet eliminado" }); // mostramos notificación
  };

  return (
    <Container className="tweets-simulator" maxWidth={false}>
      <Header />

      {/* 🔹 Pasamos setToastProps y allTweets como props */}
      <SendTweet setToastProps={setToastProps} allTweets={allTweets} />

      {/* ✅ Pasamos también deleteTweet */}
      <ListTweets allTweets={allTweets} deleteTweet={deleteTweet} />

      <Snackbar
        anchorOrigin={{
          vertical: "top",
          horizontal: "right"
        }}
        open={toastProps.open}
        autoHideDuration={1000}
        message={<span id="message-id">{toastProps.text}</span>}
        onClose={() => setToastProps({ ...toastProps, open: false })}
      />
    </Container>
  );
}

export default App;
