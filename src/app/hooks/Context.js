"use client";
import { createContext, useState, useCallback } from "react";
import GeminiApi from "./GeminiApi";
import { useTogelNav } from "./useTogelNav";

export const Context = createContext();

export const ContextProvider = ({ children }) => {
  const [apiResponse, setapiResponse] = useState(null);
  const [isLoading, setLoading] = useTogelNav(false);
  const [errorMesage, seterrorMesage] = useState("");

  const [promptHistory, setpromptHistory] = useState([]);
  const handelContextSubmit = useCallback(async (prompt) => {
    if (prompt === "") {
      alert("you Should Enter Text in input");
    } else {
      try {
        setLoading(true);
        setpromptHistory((prevPrompt) => [...prevPrompt, prompt]);
        const response = await GeminiApi(prompt);
        // console.log("From Provider API", response);
        const data = response.choices[0].message.content;
        setapiResponse(data);
        setpromptHistory((prevPrompt) => [...prevPrompt, prompt]);
        // console.log(apiResponse);
      } catch (error) {
        // console.log(error);
        seterrorMesage(error);
      } finally {
        setLoading(false);
      }
    }
  }, []);

  const contextValue = {
    apiResponse,
    isLoading,
    errorMesage,
    promptHistory,
    handelContextSubmit,
  };
  return <Context.Provider value={contextValue}>{children}</Context.Provider>;
};
