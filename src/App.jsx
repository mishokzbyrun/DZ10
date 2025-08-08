import React from "react";
import EditableRestaurant from "./components/EditableRestaurant";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <>
      <EditableRestaurant />
      <LoginForm initialLogin="admin" initialPassword="12345" />
    </>
  );
}

export default App;