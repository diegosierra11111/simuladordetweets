import React, { useState, useEffect } from "react";
import { Container, Snackbar } from "@mui/material";
import Header from "./components/Headers";
import SendTweet from "./components/SendTweet";
import ListTweets from "./components/ListTweets";
import { TWEETS_STORAGE } from "./utils/contants";

function App() {
  const [toastProps, setToastProps] = useState({ open: false, text: null });
  const [allTweets, setAllTweets] = useState([]);
  const [reloadTweets, setReloadTweets] = useState(false);

  // Recuperar tweets del localStorage
  useEffect(() => {
    const allTweetsStorage = localStorage.getItem(TWEETS_STORAGE);
    const allTweetsArray = JSON.parse(allTweetsStorage);
    setAllTweets(allTweetsArray || []);
    setReloadTweets(false);
  }, [reloadTweets]);

  // Función para borrar tweets
  const deleteTweet = (index) => {
    allTweets.splice(index, 1);
    setAllTweets([...allTweets]);
    localStorage.setItem(TWEETS_STORAGE, JSON.stringify(allTweets));
    setReloadTweets(true);

    setToastProps({
      open: true,
      text: "🗑️ Tweet eliminado correctamente",
    });
  };

  return (
    <Container className="tweets-simulator" maxWidth={false}>
      <Header />

      <SendTweet setToastProps={setToastProps} allTweets={allTweets} />

      <ListTweets allTweets={allTweets} deleteTweet={deleteTweet} />

      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={toastProps.open}
        autoHideDuration={2000}
        message={<span id="message-id">{toastProps.text}</span>}
        onClose={() => setToastProps({ open: false, text: null })}
      />
    </Container>
  );
}

export default App;
