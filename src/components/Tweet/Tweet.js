import React from "react";
import { Card, CardContent } from "@mui/material";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";
import moment from "moment";
import "./Tweet.scss";

export default function Tweet({ tweet, index, deleteTweet }) {
  const { name, tweet: tweetText, time } = tweet;

  return (
    <Card className="tweet">
      <CardContent>
        <div className="tweet__header">
          <h5>{name}</h5>
          {/* ✅ Ahora borra de verdad */}
          <DeleteTwoToneIcon 
            onClick={() => deleteTweet(index)} 
            className="delete-icon"
          />
        </div>
        <p>{tweetText}</p>
        <div className="tweet__date-add-tweet">
          {moment(time).format("DD/MM/YYYY HH:mm")}
        </div>
      </CardContent>
    </Card>
  );
}
