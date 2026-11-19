"use client";
import { useModalStore } from "@/store/modalStore";
import { Button } from "../Button/Button";
import { ModalTypes } from "@/types/modalTypes";

export default function HeaderControls() {
  const handleLogIn = () => {
    useModalStore.getState().openModal(ModalTypes.logIn);
    console.log("login success");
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
