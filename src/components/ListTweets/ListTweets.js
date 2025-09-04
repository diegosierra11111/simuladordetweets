import React from "react";
import Tweet from "../Tweet";
import "./ListTweets.scss";

export default function ListTweets(props) {
  const { allTweets, deleteTweet } = props;

  if (!allTweets || allTweets.length === 0) {
    return <h2 className="no-tweets">😢 No hay tweets aún...</h2>;
  }

  return (
    <div className="list-tweets">
      {allTweets.map((tweet, index) => (
        <Tweet
          key={index}
          tweet={tweet}
          index={index}
          deleteTweet={deleteTweet}
        />
      ))}
    </div>
  );
}
