import React, { useState } from "react";
import { FormControl, FormGroup, TextField, Button } from "@mui/material";
import "./FormSendTweet.scss";

export default function FormSendTweet(props) {
    const { sendTweet } = props; // recibimos la función como prop

    // Estado para manejar los valores del formulario
    const [formValue, setFormValue] = useState({
        name: "",
        tweet: "",
    });

    // Manejar cambios en los inputs
    const onChangeForm = (event) => {
        setFormValue({
            ...formValue,
            [event.target.name]: event.target.value,
        });
    };

    return (
        <div className="form-send-tweet">
            <h2 className="form-send-tweet__title">Enviar Tweet</h2>
            <form
                className="form-send-tweet__form"
                onSubmit={(event) => sendTweet(event, formValue)} // ejecuta la función al enviar
            >
                <FormControl>
                    <FormGroup>
                        <TextField
                            className="form-send-tweet__form-name"
                            type="text"
                            name="name"
                            value={formValue.name}
                            onChange={onChangeForm}
                            placeholder="Nombre de usuario"
                            margin="normal"
                        />
                    </FormGroup>
                    <FormGroup>
                        <TextField
                            className="form-send-tweet__form-textarea"
                            name="tweet"
                            value={formValue.tweet}
                            onChange={onChangeForm}
                            multiline
                            rows={6}
                            placeholder="Escribe tu Tweet..."
                            margin="normal"
                        />
                    </FormGroup>
                    <FormGroup>
                        <Button type="submit" variant="contained" color="primary">
                            Enviar Tweet
                        </Button>
                    </FormGroup>
                </FormControl>
            </form>
        </div>
    );
}