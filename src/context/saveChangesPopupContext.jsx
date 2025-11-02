import React, { createContext, useState, useContext, useReducer } from "react";
import {
  DIRTY_TRUE,
  DIRTY_FALSE,
  API_ROUTE,
  ROUTE_RELOAD,
  DIRTY_DEFAULT_VALUE,
} from "../actions/actionType";

const SaveChangeContext = createContext();

const useSaveChangesContext = () => useContext(SaveChangeContext);

const initialState = {
  isDirty: false,
  routeValue: "product",
  parentValue: "project-section",
  jobId: 1,
  apiRoute: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case DIRTY_DEFAULT_VALUE:
      return {
        ...state,
        isDirty: action.payload,
      };
    case DIRTY_TRUE:
      return {
        ...state,
        isDirty: true,
        routeValue: action.payload,
      };
    case DIRTY_FALSE:
      return {
        ...state,
        isDirty: false,
        routeValue: action.payload,
      };

    case ROUTE_RELOAD:
      // let route= "";
      // let parent ="";
      // const index = action.payload.indexOf("/");
      // if(index >= 0){
      //   route = action.payload.substring(index + 1,action.payload.length);
      //   parent = action.payload.substring(0, index);
      // }
      // else{
      //   route = action.payload;
      // }
      const tokens = action.payload.split("/");
      let parent = tokens[0];
      let route = tokens[1];
      let jobId = 0;
      if(tokens.length > 2){
        jobId = tokens[2];
      }

      return {
        ...state,
        routeValue: route,
        parentValue: parent,
        jobId: jobId,
      };

    case API_ROUTE:
      return {
        ...state,
        apiRoute: action.payload,
      };

    case API_ROUTE:
      return {
        ...state,
      };
    default:
      return state;
  }
};

const SaveChangesPopUpProvider = ({ children }) => {
  // Define the state or data you want to share
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isGlobalChangeActive, setIsGlobalChangeActive] = useState(false);

  return (
    <SaveChangeContext.Provider
      value={{ state, dispatch, isGlobalChangeActive }}
    >
      {children}
    </SaveChangeContext.Provider>
  );
};

export { SaveChangesPopUpProvider, useSaveChangesContext };
