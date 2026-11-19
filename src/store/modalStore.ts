import { ModalTypes } from "@/types/modalTypes";
import { create } from "zustand";

type ModalStore = {
  isModalOpen: boolean;
  modalType: ModalTypes | null;
  openModal: (type: ModalTypes) => void;
  closeModal: () => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  isModalOpen: false,
  modalType: null,
  openModal: (type) => {
    // document.body.classList.add("hidden");
    // document.getElementById("next-app")?.classList.add("hidden");
    // document.getElementById("app-layout")?.classList.add("hidden");
    set({
      isModalOpen: true,
      modalType: type,
    });
  },
  closeModal: () => {
    // document.body.classList.remove("hidden");
    // document.getElementById("next-app")?.classList.remove("hidden");
    // document.getElementById("app-layout")?.classList.remove("hidden");
    set(() => ({
      isModalOpen: false,
      modalType: null,
    }));
  },
}));
