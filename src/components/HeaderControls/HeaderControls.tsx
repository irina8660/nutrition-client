"use client";
import { Button } from "../Button/Button";

export default function HeaderControls() {
  const handleLogIn = () => {
    console.log("LogIn");
  };

  const handleSignUp = () => {
    console.log("SingUp");
  };

  return (
    <div>
      <Button primary onClick={handleLogIn}>
        LogIn
      </Button>
      <Button onClick={handleSignUp}>SingUp</Button>
    </div>
  );
}
